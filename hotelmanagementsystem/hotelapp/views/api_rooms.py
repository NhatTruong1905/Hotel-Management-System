from rest_framework import viewsets, generics, status
from rest_framework.response import Response

from hotelapp.models import Room, RoomGroup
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

        group_id = self.request.query_params.get("group_id")
        if group_id:
            queryset = queryset.filter_by_group(group_id)

        type_id = self.request.query_params.get("type_id")
        if type_id:
            queryset = queryset.filter_by_type(type_id)

        price_min = self.request.query_params.get("price_min")
        if price_min:
            queryset = queryset.filter_by_price_min(price_min)

        price_max = self.request.query_params.get("price_max")
        if price_max:
            queryset = queryset.filter_by_price_max(price_max)

        return queryset

class RoomGroupView(viewsets.ViewSet, generics.ListAPIView):
    queryset = RoomGroup.objects.prefetch_related("types").all()
    serializer_class = serializer_rooms.RoomGroupSerializer

    def list(self, request, *args, **kwargs):
        groups = self.get_serializer(instance=self.get_queryset(), many=True).data
        for i, rt in enumerate(self.get_queryset()):
            groups[i]["types"] = serializer_rooms.RoomTypeSerializer(rt.types.all(), many=True).data

        return Response(groups, status=status.HTTP_200_OK)


