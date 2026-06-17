from django.shortcuts import render
from .models import User
from rest_framework.response import Response
from rest_framework import status,generics
from .serializers import *
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny,IsAuthenticated,IsAdminUser


# Create your views here.
class UserRegisterView(generics.CreateAPIView):
    pagination_class=[AllowAny]
    serializer_class=UserRegisterSerializer
        
class UserProfileView(generics.RetrieveUpdateAPIView): 
    permission_classes=[IsAuthenticated]
    serializer_class=UserProfileSerializer
    def get_object(self):
        return self.request.user
 



class ManageUsersView(generics.RetrieveUpdateAPIView):
    permission_classes=[IsAdminUser]
    queryset=User.objects.all()
    serializer_class=MangeUserSerializer

class ManageUserListView(generics.ListAPIView):
    permission_classes=[IsAdminUser]
    queryset=User.objects.filter(is_staff=False,is_superuser=False)
    serializer_class=MangeUserSerializer
        
        



class LoginView(APIView):
    def post(self, request):
        serializer = LoginSerializer(data=request.data)

        serializer.is_valid(raise_exception=True)

        return Response(
            {
                "success": True,
                "message": "Login successful",
                "data": serializer.validated_data
            },
            status=status.HTTP_200_OK
        )

