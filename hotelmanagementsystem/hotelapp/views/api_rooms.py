from rest_framework import viewsets, generics, status
from rest_framework.response import Response

from hotelapp.models import Room, RoomGroup, RoomType
from hotelapp import paginators
from hotelapp.serializers import serializer_rooms
from rest_framework.decorators import action
from datetime import datetime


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

    @action(methods=["GET"], url_path="rooms", detail=True)
    def count_rooms(self, request, pk):
        query = self.get_object().rooms

        check_in = request.query_params.get("check_in")
        check_out = request.query_params.get("check_out")
        format_time = "%Y-%m-%d"

        if check_in and check_out:
            try:
                check_in = datetime.strptime(check_in, format_time).date()
                check_out = datetime.strptime(check_out, format_time).date()
                query = query.filter_by_date(check_in, check_out)
            except Exception as ex:
                return Response({'error': str(ex)}, status=status.HTTP_400_BAD_REQUEST)

        paginator = paginators.ItemPaginator()
        page = paginator.paginate_queryset(query.all(), request)
        if page:
            serializer = serializer_rooms.RoomSerializer(page, many=True)
            return paginator.get_paginated_response(serializer.data)


        serializer = serializer_rooms.RoomSerializer(query.all(), many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    @action(methods=["GET"], url_path="date_busy", detail=True)
    def get_date_busy(self, request, pk):
        query = self.get_object().rooms.filter_room_busy()
        return Response({"date_busy": query}, status=status.HTTP_200_OK)


