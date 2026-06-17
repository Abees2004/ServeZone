from django.shortcuts import render
from rest_framework import generics
from .serializers import *
from .models import *
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.permissions import IsAuthenticated,IsAdminUser,AllowAny
from config.permissions import IsStaffUser

# Create your views here.


class PartnerServiceCreateView(generics.CreateAPIView):
    permission_classes=[IsStaffUser]
    serializer_class = ServiceProviderUpdateSerializer


class PartnerSingleServiceUpdateView(generics.RetrieveUpdateAPIView):
    permission_classes=[IsStaffUser]
    queryset = ServiceProvider.objects.select_related('partner', 'service').all()
    serializer_class = ServiceProviderUpdateSerializer


class AdminCateogoryView(generics.ListCreateAPIView):
    permission_classes=[IsAdminUser]
    queryset = Cateogory.objects.all()
    serializer_class = CateogorySerializer


class AdminSingleCategoryView(generics.RetrieveUpdateAPIView):
    permission_classes=[IsAdminUser]
    queryset = Cateogory.objects.all()
    serializer_class = CateogorySerializer


class SeviceProvidersListView(generics.ListAPIView):
    permission_classes=[AllowAny]
    queryset = ServiceProvider.objects.select_related('partner', 'service').all()
    serializer_class = ServiceProvidersSerializer
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['service']


class SingleServiceProviderView(generics.RetrieveAPIView):
    permission_classes=[AllowAny]
    queryset = ServiceProvider.objects.select_related('partner', 'service').all()
    serializer_class = ServiceProvidersSerializer


class CateogoryListView(generics.ListAPIView):
    permission_classes=[AllowAny]
    queryset = Cateogory.objects.all()
    serializer_class = CateogorySerializer


class SingleCateogoryView(generics.RetrieveUpdateAPIView):
    permission_classes=[IsAdminUser]
    queryset = Cateogory.objects.all()
    serializer_class = CateogorySerializer


class PartnerSpecialServicesListView(generics.ListAPIView):
    permission_classes=[AllowAny]
    serializer_class = PartnerSpecialServicesSerializer

    def get_queryset(self):
        partner_id = self.kwargs.get("service_provider_id")
        return PartnerServices.objects.filter(partner_id=partner_id).select_related('partner')


class PartnerSpecialServicesView(generics.ListCreateAPIView):
    serializer_class = PartnerSpecialServicesSerializer
    permission_classes = [IsStaffUser]

    def get_queryset(self):
        return PartnerServices.objects.filter(
            partner__partner=self.request.user
        ).select_related('partner')

    def perform_create(self, serializer):
        provider = ServiceProvider.objects.get(
            partner=self.request.user
        )
        serializer.save(partner=provider)


class PartnerSpecialServicesSingleView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = PartnerSpecialServicesSerializer
    permission_classes = [IsStaffUser]
    lookup_field = "pk"

    def get_queryset(self):
        return PartnerServices.objects.filter(
            partner__partner=self.request.user
        ).select_related('partner')
