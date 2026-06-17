from rest_framework.serializers import ModelSerializer
from rest_framework import serializers
from .models import *
from users.models import User
from services.models import Cateogory, ServiceProvider
from django.db import transaction


class PartnerRegisterSerializer(ModelSerializer):
    class Meta:
        model = PartnerRegister
        fields = "__all__"
        read_only_fields = ['partner']

    def validate(self, attrs):
        user = self.context['request'].user

        if user.is_staff:
            raise serializers.ValidationError(
                {"user": "Already a Partner"}
            )

        return attrs


class PartnerSerializer(ModelSerializer):
    class Meta:
        model = User
        fields = ["username", "email"]


class CategorySerializer(ModelSerializer):
    class Meta:
        model = Cateogory
        fields = ['id', 'name']


class partnerRequestsSerializer(ModelSerializer):
    partner = PartnerSerializer(read_only=True)
    service = CategorySerializer(read_only=True)

    class Meta:
        model = PartnerRegister
        fields = "__all__"


class PartnerApproveSerializer(serializers.ModelSerializer):
    partner = PartnerSerializer(read_only=True)

    class Meta:
        model = PartnerRegister
        fields = "__all__"
        read_only_fields = ["name", "partner", "service", "image", "experience", "price", "street_name", "city",
                            "pincode", "start_time", "end_time", ]

    def update(self, instance, validated_data):
        old_status = instance.status
        new_status = validated_data.get('status', old_status)

        with transaction.atomic():
            instance = super().update(instance, validated_data)

            if old_status != 'A' and new_status == 'A':
                partner = instance.partner
                partner.is_staff = True
                partner.save()

                if not ServiceProvider.objects.filter(partner=partner).exists():
                    ServiceProvider.objects.create(
                        name=instance.name,
                        partner=partner,
                        service=instance.service,
                        image=instance.image,
                        experience=instance.experience,
                        price=instance.price,
                        street_name=instance.street_name,
                        city=instance.city,
                        pincode=instance.pincode,
                        is_active=True,
                        start_time=instance.start_time,
                        end_time=instance.end_time
                    )

        return instance
