from rest_framework import serializers
from hotelapp.models import Room, RoomType, RoomGroup


class HandleURLImage(serializers.Serializer):
    def to_representation(self, instance):
        data = super().to_representation(instance)
        data["image"] = instance.image.url
        return data

class RoomGroupSerializer(serializers.ModelSerializer):
    class Meta:
        model = RoomGroup
        fields = ["id", "name"]

class RoomTypeSerializer(serializers.ModelSerializer, HandleURLImage):
    class Meta:
        model = RoomType
        fields = '__all__'

class RoomSerializer(serializers.ModelSerializer, HandleURLImage):
    class Meta:
        model = Room
        fields = ['id', 'name', 'status', 'image', 'description']

class RoomDetailSerializer(serializers.ModelSerializer, HandleURLImage):
    type = RoomTypeSerializer()
    class Meta:
        model = RoomSerializer.Meta.model
        fields = RoomSerializer.Meta.fields + ['type']