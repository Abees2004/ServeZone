from django.urls import path
from . import views

urlpatterns=[
    path('category/',views.CateogoryListView.as_view()),
    path('category/<int:pk>/',views.SingleCateogoryView.as_view()),
    path('service-providers/',views.SeviceProvidersListView.as_view()),
    path('service-providers/<int:pk>/',views.SingleServiceProviderView.as_view()),

    path('admin-category/',views.AdminCateogoryView.as_view()),
    path('admin-category/<int:pk>/',views.AdminSingleCategoryView.as_view()),
    path('partner-service-providers/',views.PartnerServiceCreateView.as_view()),
    path('partner-service-providers/<int:pk>/',views.PartnerSingleServiceUpdateView.as_view()),

    path('partner-special-services-list/<int:service_provider_id>/',views.PartnerSpecialServicesListView.as_view()),
    path('partner-special-services/',views.PartnerSpecialServicesView.as_view()),
    path('partner-special-services/<int:pk>/',views.PartnerSpecialServicesSingleView.as_view()),
]