from django.db.models import Q
from rest_framework import viewsets, generics, status
from rest_framework.response import Response

from hotelapp.models import Room, RoomType
from hotelapp import paginators
from hotelapp.serializers import serializer_rooms
from rest_framework.decorators import action


class RoomViewSet(viewsets.ViewSet, generics.ListAPIView):
    queryset = Room.objects.filter(status=1)
    serializer_class = serializer_rooms.RoomDetailSerializer
    pagination_class = paginators.ItemPaginator

    def get_queryset(self):
        queryset = self.queryset

        q = self.request.query_params.get("q")
        if q:
            queryset = queryset.filter(Q(type__type__icontains=q) | Q(description__icontains=q))

        return queryset

class RoomTypeViewSet(viewsets.ViewSet, generics.ListAPIView):
    queryset = RoomType.objects.all()
    serializer_class = serializer_rooms.RoomTypeSerializer

    @action(methods=['GET'], detail=True, url_path='detail')
    def detail_room_type(self, request, pk):
        queryset = self.get_object().detail.all()
        serializer = serializer_rooms.RoomTypeDetailSerializer(queryset, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

