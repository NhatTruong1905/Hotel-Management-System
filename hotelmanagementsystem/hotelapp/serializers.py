from rest_framework import serializers
from hotelapp.models import Room, RoomType


class HandleURLImage(serializers.Serializer):
    def to_representation(self, instance):
        data = super().to_representation(instance)
        data["image"] = instance.image.url
        return data

class RoomSerializer(serializers.ModelSerializer, HandleURLImage):
    class Meta:
        model = Room
        fields = '__all__'

class RoomTypeSerializer(serializers.ModelSerializer):
    class Meta:
        model = RoomType
        fields = '__all__'