from django.urls import path, include
from rest_framework import routers
from hotelapp.views.api_rooms import RoomView, RoomGroupView, RoomTypeView
from .admin import admin_site
from .views.api_users import UserView, LoginView

router = routers.DefaultRouter()
router.register('rooms', RoomView, basename='rooms')
router.register('room-groups', RoomGroupView, basename='room-groups')
router.register('users', UserView, basename='users')
router.register('room-types', RoomTypeView, basename='room-types')

urlpatterns = [
    path('users/login/', LoginView.as_view(), name='users-login'),
    path('', include(router.urls)),
    path('admin/', admin_site.urls),

]
