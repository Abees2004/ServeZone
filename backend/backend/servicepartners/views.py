from django.shortcuts import render
from rest_framework import generics
from .serializers import *
from .models import *
from users.serializers import MangeUserSerializer
from rest_framework.permissions import IsAuthenticated,IsAdminUser,AllowAny

# Create your views here.


class PartnerRegisterView(generics.CreateAPIView):
    permission_classes=[AllowAny]
    serializer_class = PartnerRegisterSerializer

    def perform_create(self, serializer):
        serializer.save(partner=self.request.user)


class PartnerRequestsListView(generics.ListAPIView):
    permission_classes=[IsAdminUser]
    queryset = PartnerRegister.objects.filter(status='P').select_related('partner', 'service')
    serializer_class = partnerRequestsSerializer


class ApprovePartnerView(generics.RetrieveUpdateAPIView):
    permission_classes=[IsAdminUser]
    queryset = PartnerRegister.objects.select_related('partner', 'service').all()
    serializer_class = PartnerApproveSerializer


class ManagePartnerListView(generics.ListAPIView):
    permission_classes=[IsAdminUser]
    queryset = User.objects.filter(is_staff=True, is_superuser=False)
    serializer_class = MangeUserSerializer
