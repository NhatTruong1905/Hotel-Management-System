from django.urls import path, include
from rest_framework import routers
from hotelapp.views.api_rooms import RoomView, RoomGroupView, RoomTypeView
from hotelapp.views.api_bookings import BookingViewSet
from hotelapp.views.api_services import ServiceView
from .admin import admin_site
from hotelapp.views.api_users import UserView, UserLoginViewSet
from hotelapp.views.api_payments import PaymentView

router = routers.DefaultRouter()
router.register('rooms', RoomView, basename='rooms')
router.register('room-groups', RoomGroupView, basename='room-groups')
router.register('users', UserView, basename='users')
router.register('users', UserLoginViewSet, basename='users-login')
router.register('room-types', RoomTypeView, basename='room-types')
router.register('services', ServiceView, basename='services')
router.register('bookings', BookingViewSet, basename='bookings')
router.register('payments', PaymentView, basename='payments')

urlpatterns = [
    path('', include(router.urls)),
    path('admin/', admin_site.urls),

]
