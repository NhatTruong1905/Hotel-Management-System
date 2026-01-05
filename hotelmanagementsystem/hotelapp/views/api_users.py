from rest_framework import viewsets, generics, status, parsers, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.views import APIView

from hotelapp.models import User
from hotelapp.serializers import serializer_users
import requests


class UserView(viewsets.ViewSet, generics.CreateAPIView):
    queryset = User.objects.filter(is_active=True)
    serializer_class = serializer_users.UserSerializer
    parser_classes = (parsers.MultiPartParser,)

    def get_permissions(self):
        if self.action == 'get_current_user':
            return [permissions.IsAuthenticated()]

        return [permissions.AllowAny()]

    @action(methods=['get'], url_path="current-user", detail=False)
    def get_current_user(self, request):
        return Response(serializer_users.UserSerializer(request.user).data, status=status.HTTP_200_OK)


class LoginView(APIView):
    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')
        client_id = request.data.get('client_id')
        client_secret = request.data.get('client_secret')

        if not username or not password:
            return Response({'error': 'Vui lòng nhập username hoặc password chính xác'},
                            status=status.HTTP_400_BAD_REQUEST)

        urlOauth2 = 'http://127.0.0.1:8000/o/token/'

        data = {
            'username': username,
            'password': password,
            'client_id': client_id,
            'client_secret': client_secret,
            'grant_type': 'password',
        }

        try:
            tokenDataOath2 = requests.post(urlOauth2, data=data)
            return Response(tokenDataOath2.json(), status=status.HTTP_200_OK)
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)
