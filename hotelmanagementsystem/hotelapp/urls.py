from django.urls import path, include
from rest_framework import routers

from hotelapp.views.rooms import RoomViewSet

router = routers.DefaultRouter()
router.register('rooms', RoomViewSet, basename='rooms')

urlpatterns = [
    path('', include(router.urls)),
]