from django.urls import path
from . import views

urlpatterns=[
    
    path('partner-dashboard/',views.PartnerDashboardAPIView.as_view()),
    path('admin-dashboard/',views.AdminDashboardAPIView.as_view()),

]