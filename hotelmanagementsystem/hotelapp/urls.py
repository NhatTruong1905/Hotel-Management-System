from django.urls import path, include
from rest_framework import routers
from hotelapp.views.api_rooms import RoomView, RoomGroupView, RoomTypeView
from hotelapp.views.api_bookings import BookingViewSet
from hotelapp.views.api_services import ServiceView
from .admin import admin_site
from .views.api_users import UserView, UserLoginViewSet

router = routers.DefaultRouter()
router.register('rooms', RoomView, basename='rooms')
router.register('room-groups', RoomGroupView, basename='room-groups')
router.register('users', UserView, basename='users')
router.register('users', UserLoginViewSet, basename='users-login')
router.register('room-types', RoomTypeView, basename='room-types')
router.register('services', ServiceView, basename='services')
router.register('bookings', BookingViewSet, basename='bookings')

urlpatterns = [
    path('', include(router.urls)),
    path('admin/', admin_site.urls),

]
