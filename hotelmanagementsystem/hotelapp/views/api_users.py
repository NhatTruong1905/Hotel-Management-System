from oauthlib.uri_validate import query
from rest_framework import viewsets, generics, status, parsers, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
import os

from hotelapp.models import User, Booking
from hotelapp.serializers import serializer_users
import requests

from hotelapp.serializers.serializer_bookings import BookingSerializer


class UserLoginViewSet(viewsets.ViewSet):
    queryset = User.objects.filter(is_active=True)
    serializer_class = serializer_users.UserLoginSerializer

    @action(methods=['post'], url_path="login", detail=False)
    def login_user(self, request):
        serializer = self.serializer_class(data=request.data)
        serializer.is_valid(raise_exception=True)
        username = serializer.validated_data['username']
        password = serializer.validated_data['password']

        if not username or not password:
            return Response({'error': 'Vui lòng nhập username hoặc password chính xác'}, status=status.HTTP_400_BAD_REQUEST)

        url_oauth2 = request.build_absolute_uri('/o/token/')

        data = {
            'username': username,
            'password': password,
            'client_id': os.getenv('OAUTH2_CLIENT_ID'),
            'client_secret': os.getenv('OAUTH2_CLIENT_SECRET'),
            'grant_type': 'password',
        }

        try:
            token_data_oauth2 = requests.post(url_oauth2, data=data)
            return Response(token_data_oauth2.json(), status=token_data_oauth2.status_code)
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)


class UserView(viewsets.ViewSet):
    queryset = User.objects.filter(is_active=True)
    serializer_class = serializer_users.UserSerializer
    parser_classes = [parsers.MultiPartParser]

    def get_permissions(self):
        if self.action in ['get_current_user', "get_bookings"]:
            return [permissions.IsAuthenticated()]

        return [permissions.AllowAny()]

    @action(methods=['post'], url_path="register", detail=False)
    def register_user(self, request):
        serializer = self.serializer_class(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


    @action(methods=['get'], url_path="current-user", detail=False)
    def get_current_user(self, request):
        return Response(serializer_users.UserSerializer(request.user).data, status=status.HTTP_200_OK)
