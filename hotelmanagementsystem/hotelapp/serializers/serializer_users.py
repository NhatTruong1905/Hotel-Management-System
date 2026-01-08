from rest_framework import serializers
from hotelapp.models import User, Role
from hotelapp.utils import Validate
import re
from PIL import Image


class HandleURLImage(serializers.ModelSerializer):
    def to_representation(self, instance):
        data = super().to_representation(instance)
        if getattr(instance.avatar, 'url', None):
            data['avatar'] = instance.avatar.url

        return data

class UserLoginSerializer(serializers.Serializer):
    username = serializers.CharField(required=True)
    password = serializers.CharField(required=True, write_only=True)


class UserSerializer(HandleURLImage):
    class Meta:
        model = User
        fields = ['id', 'first_name', 'last_name', 'username', 'password', 'phone', 'email', 'address', 'avatar',
                  'role']
        extra_kwargs = {'password': {'write_only': True}}

    def validate_phone(self, value):
        if not Validate.phone(value):
            raise serializers.ValidationError("Phone number is invalid")
        return value

    def validate_email(self, value):
        if not Validate.email(value):
            raise serializers.ValidationError("Email number is invalid")
        return value

    def validate_avatar(self, value):
        if Validate.avatar(value):
            raise serializers.ValidationError("Avatar image is invalid")
        return value

    def create(self, validated_data):
        u = User(**validated_data)
        u.set_password(validated_data['password'])
        u.is_superuser = False
        u.is_staff = False
        role_khach_hang = Role.objects.get(role='Khách hàng')
        u.role_id = role_khach_hang.id

        u.save()

        return u
