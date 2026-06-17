from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, generics
from .models import *
from services.models import ServiceProvider
from users.models import User
from datetime import datetime, time, timedelta
from django.shortcuts import get_object_or_404
from .serializers import *
from rest_framework.permissions import IsAuthenticated
from django.db import transaction, IntegrityError
from django.utils import timezone
from rest_framework.permissions import IsAdminUser,IsAuthenticated,AllowAny
from config.permissions import IsStaffUser

# Create your views here.


def expire_overdue_bookings():
    now = timezone.now()
    expired = Booking.objects.filter(
        status='A',
        payment_deadline__isnull=False,
        payment_deadline__lt=now,
    ).exclude(
        payment__status='paid'
    )
    count = expired.update(status='R')
    return count


class AvailableSlotsView(APIView):
    permission_classes=[AllowAny]
    def get(self, request):
        expire_overdue_bookings()

        date = request.query_params.get('date')
        provider_id = request.query_params.get('service_provider')

        if not date or not provider_id:
            return Response(
                {"error": "date and service_provider required"},
                status=status.HTTP_400_BAD_REQUEST
            )

        provider = get_object_or_404(ServiceProvider, id=provider_id)

        start_hour = provider.start_time.hour
        end_hour = provider.end_time.hour

        all_slots = [
            f"{hour:02d}:00:00"
            for hour in range(start_hour, end_hour + 1)
        ]

        booked = Booking.objects.filter(
            date=date,
            service_provider=provider,
            status='A',
            payment__status='paid'
        ).values_list('time_slot', flat=True)

        booked_slots = [str(b) for b in booked]

        pending = Booking.objects.filter(
            date=date,
            service_provider=provider,
            status__in=['P', 'W']
        ).values_list('time_slot', flat=True)

        pending_slots = list(set(str(p) for p in pending))

        return Response({
            "all_slots": all_slots,
            "booked_slots": booked_slots,
            "pending_slots": pending_slots,
        })


class PlaceBookingView(APIView):
    permission_classes=[IsAuthenticated]
    def post(self, request):

        user = request.user

        provider_id = request.data.get('service_provider')
        date = request.data.get('date')
        time_slot = request.data.get('time_slot')
        street_name = request.data.get('street_name', '')
        city = request.data.get('city', '')
        pincode = request.data.get('pincode', '')

        if not provider_id or not date or not time_slot:
            return Response(
                {"error": "service_provider, date and time_slot required"},
                status=status.HTTP_400_BAD_REQUEST
            )

        provider = get_object_or_404(ServiceProvider, id=provider_id)

        try:
            time_slot_obj = datetime.strptime(time_slot, "%H:%M:%S").time()
        except ValueError:
            return Response(
                {"error": "Invalid time format. Use HH:MM:SS"},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Check working hours
        if not (provider.start_time <= time_slot_obj < provider.end_time):
            return Response(
                {"error": "Time outside working hours"},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            with transaction.atomic():
                if Booking.objects.filter(
                    date=date,
                    service_provider=provider,
                    time_slot=time_slot_obj,
                    status='A',
                    payment__status='paid'
                ).exists():
                    return Response(
                        {"error": "This slot is already booked and paid"},
                        status=status.HTTP_400_BAD_REQUEST
                    )

                existing = Booking.objects.filter(
                    date=date,
                    service_provider=provider,
                    time_slot=time_slot_obj,
                    status__in=['P', 'W', 'A']
                ).exists()

                new_status = 'W' if existing else 'P'

                booking = Booking.objects.create(
                    user=user,
                    service_provider=provider,
                    date=date,
                    price=provider.price,
                    time_slot=time_slot_obj,
                    street_name=street_name,
                    city=city,
                    pincode=pincode,
                    status=new_status,
                )
        except IntegrityError:
            return Response(
                {"error": "Failed to create booking due to a database conflict. Please try again."},
                status=status.HTTP_409_CONFLICT
            )

        if new_status == 'W':
            return Response(
                {"message": "Booking is in waiting list", "waiting": True, "booking_id": booking.id},
                status=status.HTTP_201_CREATED
            )

        return Response(
            {"message": "Booking created successfully", "waiting": False, "booking_id": booking.id},
            status=status.HTTP_201_CREATED
        )




_BOOKING_SELECT_RELATED = (
    'user',
    'service_provider',
    'service_provider__partner',
    'service_provider__service',
)


class BookingsAllView(generics.ListAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = BookingsViewSerializer

    def get_queryset(self):
        expire_overdue_bookings()

        user = self.request.user

        if user.is_superuser:
            return Booking.objects.select_related(*_BOOKING_SELECT_RELATED).all()

        elif user.is_staff:
            return Booking.objects.select_related(*_BOOKING_SELECT_RELATED).filter(
                service_provider__partner=user
            )

        elif user:
            return Booking.objects.select_related(*_BOOKING_SELECT_RELATED).filter(
                user=user
            )

        return Booking.objects.none()


class SingleBookingsView(generics.RetrieveAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = BookingsViewSerializer

    def get_queryset(self):
        # Run expiry check
        expire_overdue_bookings()

        user = self.request.user

        if user.is_superuser:
            return Booking.objects.select_related(*_BOOKING_SELECT_RELATED).all()

        elif user.is_staff:
            return Booking.objects.select_related(*_BOOKING_SELECT_RELATED).filter(
                service_provider__partner=user
            )

        elif user:
            return Booking.objects.select_related(*_BOOKING_SELECT_RELATED).filter(
                user=user
            )

        return Booking.objects.none()


class PartnerBookingRequestsView(generics.ListAPIView):
    permission_classes=[IsStaffUser]
    serializer_class = PartnerBookingSerializer

    def get_queryset(self):
        return Booking.objects.filter(status__in=['P', 'W']).select_related(
            'user', 'service_provider'
        )


class PartnerPendingBookingsView(generics.ListAPIView):
    permission_classes=[IsStaffUser]
    serializer_class = PartnerBookingSerializer

    def get_queryset(self):
        return Booking.objects.filter(status='A').select_related(
            'user', 'service_provider'
        )


class PartnerSingleBookingView(generics.RetrieveUpdateAPIView):
    permission_classes=[IsStaffUser]
    serializer_class = PartnerBookingSerializer

    def get_queryset(self):
        return Booking.objects.select_related(
            'user', 'service_provider'
        ).all()
