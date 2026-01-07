from rest_framework import viewsets, generics, status
from hotelapp.models import Service
from hotelapp.serializers import serializer_services
from hotelapp import paginators


class ServiceView(viewsets.ViewSet, generics.ListAPIView):
    queryset = Service.objects.all()
    serializer_class = serializer_services.ServiceSerializer