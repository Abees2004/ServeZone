from django.urls import path
from . import views

urlpatterns=[
    path('partner-register/',views.PartnerRegisterView.as_view()),
    path('partner-requests-list/',views.PartnerRequestsListView.as_view()),
    path('partner-approve/<int:pk>/',views.ApprovePartnerView.as_view()),
    path('mangae-partners-list/',views.ManagePartnerListView.as_view()),
]