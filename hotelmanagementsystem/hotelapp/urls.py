from django.urls import path, include
from rest_framework import routers
from hotelapp.views.api_rooms import RoomView, RoomGroupView, RoomTypeView
from hotelapp.views.api_services import ServiceView
from .admin import admin_site
from .views.api_users import UserView

router = routers.DefaultRouter()
router.register('rooms', RoomView, basename='rooms')
router.register('room-groups', RoomGroupView, basename='room-groups')
router.register('users', UserView, basename='users')
router.register('room-types', RoomTypeView, basename='room-types')
router.register('services', ServiceView, basename='services')

urlpatterns = [
    path('', include(router.urls)),
    path('admin/', admin_site.urls),

]
