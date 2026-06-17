from django.shortcuts import render

# Create your views here.
from django.db.models import Count, Q, Sum
from django.db.models.functions import TruncMonth
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
import datetime

from bookings.models import Booking
from users.models import User
from servicepartners.models import PartnerRegister
from rest_framework.permissions import IsAdminUser
from config.permissions import IsStaffUser


class PartnerDashboardAPIView(APIView):
    permission_classes = [IsStaffUser]

    def get(self, request):
        provider = request.user

        stats = Booking.objects.filter(
            service_provider__partner=provider
        ).aggregate(
            total_orders=Count('id'),
            pending_orders=Count('id', filter=Q(status='P')),
            approved_orders=Count('id', filter=Q(status='A')),
            completed_orders=Count('id', filter=Q(status='C')),
            total_amount=Sum(
                'price',
                filter=Q(status='C')
            )
        )

        stats["total_amount"] = stats["total_amount"] or 0

        recent_bookings = Booking.objects.filter(
            service_provider__partner=provider
        ).select_related('user', 'service_provider__service').order_by('-created_at')[:5]

        bookings_list = []
        status_map = {
            'P': 'Pending',
            'W': 'Waiting',
            'A': 'Approved',
            'R': 'Rejected',
            'C': 'Completed'
        }
        status_type_map = {
            'P': 'warning',
            'W': 'warning',
            'A': 'success',
            'R': 'danger',
            'C': 'success'
        }

        for b in recent_bookings:
            bookings_list.append({
                "id": f"BK-{b.id}",
                "name": b.user.username,
                "email": b.user.email,
                "date": b.date.strftime("%b %d, %Y") if b.date else "",
                "time": b.time_slot.strftime("%H:%M") if b.time_slot else "",
                "amount": f"${b.price}",
                "gateway": "Cash/Card", 
                "status": status_map.get(b.status, b.status),
                "statusType": status_type_map.get(b.status, "warning"),
                "service": b.service_provider.service.name if b.service_provider and b.service_provider.service else "Service",
            })

        stats["recent_bookings"] = bookings_list

        return Response(stats)


class AdminDashboardAPIView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        if not request.user.is_superuser:
            return Response({"error": "Admin access required"}, status=403)

        total_revenue = Booking.objects.filter(status='C').aggregate(Sum('price'))['price__sum'] or 0
        total_users = User.objects.filter(is_superuser=False).count()
        total_partners = User.objects.filter(is_staff=True).count()
        active_bookings = Booking.objects.filter(status__in=['P', 'W', 'A']).count()
        pending_partners = PartnerRegister.objects.filter(status='P').count()

        six_months_ago = datetime.date.today() - datetime.timedelta(days=180)
        monthly_revenue = Booking.objects.filter(
            status='C',
            date__gte=six_months_ago
        ).annotate(
            month=TruncMonth('date')
        ).values('month').annotate(
            revenue=Sum('price')
        ).order_by('month')

        trend = []
        for item in monthly_revenue:
            if item['month']:
                month_name = item['month'].strftime('%b')
                trend.append({
                    "name": month_name,
                    "revenue": item['revenue'] or 0
                })

        if not trend:
            trend = [
                {"name": "Jun", "revenue": 0},
                {"name": "Jul", "revenue": 0},
                {"name": "Aug", "revenue": 0},
                {"name": "Sep", "revenue": 0},
                {"name": "Oct", "revenue": 0},
                {"name": "Nov", "revenue": 0},
            ]
        recent = Booking.objects.select_related('user', 'service_provider__partner', 'service_provider__service').order_by('-created_at')[:5]
        bookings_list = []
        status_map = {
            'P': 'Pending',
            'W': 'Waiting',
            'A': 'Approved',
            'R': 'Rejected',
            'C': 'Completed'
        }
        status_type_map = {
            'P': 'warning',
            'W': 'warning',
            'A': 'success',
            'R': 'danger',
            'C': 'success'
        }

        for b in recent:
            bookings_list.append({
                "id": f"BK-{b.id}",
                "name": b.user.username,
                "email": b.user.email,
                "date": b.date.strftime("%b %d, %Y") if b.date else "",
                "time": b.time_slot.strftime("%H:%M") if b.time_slot else "",
                "amount": f"${b.price}",
                "gateway": "Online/Cash",
                "status": status_map.get(b.status, b.status),
                "statusType": status_type_map.get(b.status, "warning"),
                "service": b.service_provider.service.name if b.service_provider and b.service_provider.service else "Service",
                "provider": b.service_provider.name if b.service_provider else "Provider"
            })

        return Response({
            "kpis": {
                "total_revenue": f"${total_revenue}",
                "total_users": total_users,
                "total_partners": total_partners,
                "active_bookings": active_bookings,
                "pending_partners": pending_partners
            },
            "revenue_trend": trend,
            "recent_bookings": bookings_list
        })
