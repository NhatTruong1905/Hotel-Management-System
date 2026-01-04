from rest_framework import viewsets, generics, status
from rest_framework.response import Response

from hotelapp.models import Room, RoomGroup, RoomType
from hotelapp import paginators
from hotelapp.serializers import serializer_rooms
from rest_framework.decorators import action


class RoomView(viewsets.ViewSet, generics.ListAPIView):
    queryset = Room.objects.available()
    serializer_class = serializer_rooms.RoomDetailSerializer
    pagination_class = paginators.ItemPaginator

    def get_queryset(self):
        queryset = self.queryset

        q = self.request.query_params.get("q")
        if q:
            queryset = queryset.filter_by_content(q)

        return queryset

class RoomGroupView(viewsets.ViewSet, generics.ListAPIView):
    queryset = RoomGroup.objects.prefetch_related("types").all()
    serializer_class = serializer_rooms.RoomGroupSerializer

class RoomTypeView(viewsets.ViewSet, generics.ListAPIView):
    queryset = RoomType.objects.all()
    serializer_class = serializer_rooms.RoomTypeSerializer
    pagination_class = paginators.ItemPaginator

    def get_queryset(self):
        queryset = self.queryset

        q = self.request.query_params.get("q")
        if q:
            queryset = queryset.filter_by_content(q)

        group_id = self.request.query_params.get("group_id")
        if group_id:
            queryset = queryset.filter_by_group(group_id)

        min_price = self.request.query_params.get("min_price")
        if min_price:
            queryset = queryset.filter_by_min_price(min_price)

        max_price = self.request.query_params.get("max_price")
        if max_price:
            queryset = queryset.filter_by_max_price(max_price)

        return queryset

