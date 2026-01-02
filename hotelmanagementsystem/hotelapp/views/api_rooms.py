from django.db.models import Q
from rest_framework import viewsets, generics, status
from rest_framework.response import Response

from hotelapp.models import Room, RoomType, RoomTypeDetail
from hotelapp import paginators
from hotelapp.serializers import serializer_rooms
from rest_framework.decorators import action


class RoomView(viewsets.ViewSet, generics.ListAPIView):
    queryset = Room.objects.filter(status=1)
    serializer_class = serializer_rooms.RoomDetailSerializer
    pagination_class = paginators.ItemPaginator

    def get_queryset(self):
        queryset = self.queryset

        q = self.request.query_params.get("q")
        if q:
            queryset = queryset.filter(Q(type_detail__name__icontains=q) | Q(description__icontains=q))

        group_id = self.request.query_params.get("group_id")
        if group_id:
            queryset = queryset.filter(type_detail__type_id=group_id)

        type_detail_id = self.request.query_params.get("type-detail-id")
        if type_detail_id:
            queryset = queryset.filter(type_detail_id=type_detail_id)

        return queryset

class RoomTypeView(viewsets.ViewSet, generics.ListAPIView):
    queryset = RoomType.objects.prefetch_related("details").all()
    serializer_class = serializer_rooms.RoomTypeSerializer

    def list(self, request, *args, **kwargs):
        room_types = self.get_serializer(instance=self.get_queryset(), many=True).data
        for i, rt in enumerate(self.get_queryset()):
            room_types[i]["details"] = serializer_rooms.RoomTypeDetailSerializer(rt.details.all(), many=True).data

        return Response(room_types, status=status.HTTP_200_OK)


