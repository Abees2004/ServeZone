from django.conf import settings
from django.shortcuts import get_object_or_404
from django.db import transaction, IntegrityError
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from datetime import datetime
from django.utils import timezone

from bookings.models import Booking
from services.models import ServiceProvider
from .models import Payment


_razorpay_client = None

def get_razorpay_client():
    global _razorpay_client
    if _razorpay_client is None:
        import razorpay
        _razorpay_client = razorpay.Client(
            auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET)
        )
    return _razorpay_client


class CreateOrderView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):
        user = request.user
        booking_id = request.data.get('booking_id')

        if not booking_id:
            return Response(
                {"error": "booking_id is required"},
                status=status.HTTP_400_BAD_REQUEST
            )

        booking = get_object_or_404(Booking, id=booking_id)

        if booking.user != user:
            return Response(
                {"error": "This booking does not belong to you"},
                status=status.HTTP_403_FORBIDDEN
            )

        if booking.status != 'A':
            return Response(
                {"error": "Booking is not approved. Current status: " + booking.get_status_display()},
                status=status.HTTP_400_BAD_REQUEST
            )

        if hasattr(booking, 'payment') and booking.payment.status == 'paid':
            return Response(
                {"error": "Payment has already been completed for this booking"},
                status=status.HTTP_400_BAD_REQUEST
            )

        if booking.payment_deadline and timezone.now() > booking.payment_deadline:
            booking.status = 'R'
            booking.save()
            return Response(
                {"error": "Payment deadline has expired. Your booking has been cancelled."},
                status=status.HTTP_400_BAD_REQUEST
            )

        amount_in_paise = booking.price * 100

        try:
            with transaction.atomic():
                razorpay_order = get_razorpay_client().order.create({
                    "amount": amount_in_paise,
                    "currency": "INR",
                    "receipt": f"booking_{booking.id}",
                    "notes": {
                        "booking_id": str(booking.id),
                        "user_id": str(user.id),
                    }
                })
                payment, created = Payment.objects.update_or_create(
                    booking=booking,
                    defaults={
                        'razorpay_order_id': razorpay_order['id'],
                        'amount': amount_in_paise,
                        'status': 'created',
                    }
                )

        except IntegrityError:
            return Response(
                {"error": "Failed to create payment order. Please try again."},
                status=status.HTTP_409_CONFLICT
            )

        return Response({
            "order_id": razorpay_order['id'],
            "amount": amount_in_paise,
            "currency": "INR",
            "key_id": settings.RAZORPAY_KEY_ID,
            "booking_id": booking.id,
        }, status=status.HTTP_201_CREATED)


class VerifyPaymentView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):
        razorpay_order_id = request.data.get('razorpay_order_id')
        razorpay_payment_id = request.data.get('razorpay_payment_id')
        razorpay_signature = request.data.get('razorpay_signature')

        if not all([razorpay_order_id, razorpay_payment_id, razorpay_signature]):
            return Response(
                {"error": "razorpay_order_id, razorpay_payment_id, and razorpay_signature are required"},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            payment = Payment.objects.select_related('booking').get(
                razorpay_order_id=razorpay_order_id
            )
        except Payment.DoesNotExist:
            return Response(
                {"error": "Payment not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        # Verify signature
        import razorpay
        try:
            get_razorpay_client().utility.verify_payment_signature({
                'razorpay_order_id': razorpay_order_id,
                'razorpay_payment_id': razorpay_payment_id,
                'razorpay_signature': razorpay_signature,
            })
        except razorpay.errors.SignatureVerificationError:
            payment.status = 'failed'
            payment.save()
            return Response(
                {"error": "Payment verification failed"},
                status=status.HTTP_400_BAD_REQUEST
            )
        payment.razorpay_payment_id = razorpay_payment_id
        payment.razorpay_signature = razorpay_signature
        payment.status = 'paid'
        payment.save()

        return Response({
            "message": "Payment verified successfully",
            "booking_id": payment.booking.id,
        }, status=status.HTTP_200_OK)
