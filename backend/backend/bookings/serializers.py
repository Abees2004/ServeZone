from rest_framework.serializers import ModelSerializer
from .models import Booking
from services.serializers import CateogoryReadSerializer, ServiceProvidersSerializer
from users.models import User
from rest_framework import serializers
from django.utils import timezone
from django.db import transaction
from datetime import timedelta


class UserSerializer(ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email']


class BookingsViewSerializer(ModelSerializer):
    user = UserSerializer(read_only=True)
    service = CateogoryReadSerializer(read_only=True)
    service_provider = ServiceProvidersSerializer(read_only=True)
    payment_status = serializers.SerializerMethodField()

    class Meta:
        model = Booking
        fields = "__all__"
        read_only_fields = ["user", "service_provider", "service", "date", "time_slot", "created_at"]

    def get_payment_status(self, obj):
        if hasattr(obj, 'payment'):
            return obj.payment.status
        return None


class PartnerBookingSerializer(ModelSerializer):
    user = UserSerializer(read_only=True)

    class Meta:
        model = Booking
        fields = "__all__"
        read_only_fields = ["service_provider", "user", "date", "time_slot"]

    def update(self, instance, validated_data):
        new_status = validated_data.get("status", instance.status)

        with transaction.atomic():
            if new_status == "A":
                now = timezone.now()
                instance.approved_at = now
                instance.payment_deadline = now + timedelta(hours=2)
                Booking.objects.filter(
                    date=instance.date,
                    time_slot=instance.time_slot,
                    service_provider=instance.service_provider,
                    status__in=['P', 'W']
                ).exclude(
                    pk=instance.pk
                ).update(status="R")

            if new_status == "C":
                now = timezone.now()

                booking_datetime = timezone.datetime.combine(
                    instance.date, instance.time_slot
                )

                booking_datetime = timezone.make_aware(booking_datetime)

                if now < booking_datetime:
                    raise serializers.ValidationError(
                        {"error": "Cannot complete service before slot time"}
                    )

            instance.status = new_status
            instance.save()

        return instance
