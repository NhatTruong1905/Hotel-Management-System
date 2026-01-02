from django.urls import path, include
from rest_framework import routers
from hotelapp.views.api_rooms import RoomView, RoomTypeView
from .admin import admin_site

router = routers.DefaultRouter()
router.register('rooms', RoomView, basename='rooms')
router.register('room-types', RoomTypeView, basename='room-types')

urlpatterns = [
    path('', include(router.urls)),
    path('admin/', admin_site.urls),
]
