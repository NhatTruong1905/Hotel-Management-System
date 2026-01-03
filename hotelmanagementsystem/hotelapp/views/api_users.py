from rest_framework import viewsets, generics, status, parsers, permissions
from rest_framework.decorators import action
from rest_framework.response import Response

from hotelapp.models import User
from hotelapp.serializers import serializer_users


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
