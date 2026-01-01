from rest_framework import viewsets, generics, status
from rest_framework.response import Response

from hotelapp.models import Room, RoomType
from hotelapp import serializers, paginators
from rest_framework.decorators import action

class RoomViewSet(viewsets.ViewSet, generics.ListAPIView):
    queryset = Room.objects.all()
    serializer_class = serializers.RoomSerializer
    pagination_class = paginators.ItemPaginator

    @action(methods=['GET'], url_path="types", detail=False)
    def get_room_type(self, request):
        queryset = RoomType.objects.all()
        serializer = serializers.RoomTypeSerializer(queryset, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

