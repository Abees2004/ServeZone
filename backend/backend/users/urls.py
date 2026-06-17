from django.urls import path
from . import views
from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns=[
    
    path('user-register/',views.UserRegisterView.as_view()),
    path('user-profile/',views.UserProfileView.as_view()),

    path('mangae-users-list/',views.ManageUserListView.as_view()),
    path('manage-users/<int:pk>/',views.ManageUsersView.as_view()),

    path('login/',views.LoginView.as_view()),
    path('refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]