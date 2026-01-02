from django.urls import path, include
from rest_framework import routers
from .admin import admin_site
from hotelapp.views.api_rooms import RoomViewSet, RoomTypeViewSet

router = routers.DefaultRouter()
router.register('rooms', RoomViewSet, basename='rooms')
router.register('room-types', RoomTypeViewSet, basename='room-types')

urlpatterns = [
    path('', include(router.urls)),
    path('admin/', admin_site.urls),
]
