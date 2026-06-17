from django.urls import path
from . import views

urlpatterns=[
    
    path('available-slots/',views.AvailableSlotsView.as_view()),
    path('place-booking/',views.PlaceBookingView.as_view()),
    path('bookings/',views.BookingsAllView.as_view()),
    path('bookings/<int:pk>/',views.SingleBookingsView.as_view()),

    path('partner-bookings-requests/',views.PartnerBookingRequestsView.as_view()),
    path('partner-bookings-pending/',views.PartnerPendingBookingsView.as_view()),
    path('partner-bookings-update/<int:pk>/',views.PartnerSingleBookingView.as_view()),
]