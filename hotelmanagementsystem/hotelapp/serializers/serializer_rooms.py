from rest_framework import serializers
from hotelapp.models import Room, RoomTypeDetail, RoomType


class HandleURLImage(serializers.Serializer):
    def to_representation(self, instance):
        data = super().to_representation(instance)
        data["image"] = instance.image.url
        return data

class RoomTypeSerializer(serializers.ModelSerializer):
    class Meta:
        model = RoomType
        fields = ["id", "name"]

class RoomTypeDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = RoomTypeDetail
        fields = '__all__'

class RoomSerializer(serializers.ModelSerializer, HandleURLImage):
    class Meta:
        model = Room
        fields = ['id', 'name', 'status', 'image', 'description']

class RoomDetailSerializer(serializers.ModelSerializer, HandleURLImage):
    type_detail = RoomTypeDetailSerializer()
    class Meta:
        model = RoomSerializer.Meta.model
        fields = RoomSerializer.Meta.fields + ['type_detail']