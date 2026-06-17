from rest_framework.serializers import ModelSerializer
from .models import *
from users.models import User


class CateogoryReadSerializer(ModelSerializer):
    class Meta:
        model = Cateogory
        fields = "__all__"


class ServiceProviderUpdateSerializer(ModelSerializer):
    class Meta:
        model = ServiceProvider
        fields = "__all__"
        read_only_fields = ['service', 'partner', 'status']


class ServicePartnerSerializer(ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "email"]


class ServiceProvidersSerializer(ModelSerializer):
    partner = ServicePartnerSerializer(read_only=True)
    service = CateogoryReadSerializer(read_only=True)

    class Meta:
        model = ServiceProvider
        fields = "__all__"


class CateogorySerializer(ModelSerializer):
    class Meta:
        model = Cateogory
        fields = "__all__"
        read_only_fields = ['status']


class PartnerSpecialServicesSerializer(ModelSerializer):
    class Meta:
        model = PartnerServices
        fields = "__all__"
        read_only_fields = ["partner"]
