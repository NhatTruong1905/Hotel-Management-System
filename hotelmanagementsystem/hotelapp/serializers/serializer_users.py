from rest_framework import serializers
from hotelapp.models import User, Role


class HandleURLImage(serializers.ModelSerializer):
    def to_representation(self, instance):
        data = super().to_representation(instance)
        if getattr(instance.avatar, 'url', None):
            data['avatar'] = instance.avatar.url

        return data


class UserSerializer(HandleURLImage):
    class Meta:
        model = User
        fields = ['id', 'first_name', 'last_name', 'username', 'password', 'phone', 'email', 'address', 'avatar',
                  'role']
        extra_kwargs = {'password': {'write_only': True}}

    def create(self, validated_data):
        u = User(**validated_data)
        u.set_password(validated_data['password'])
        u.is_superuser = False
        u.is_staff = False
        role_khach_hang = Role.objects.get(role='Khách hàng')
        u.role_id = role_khach_hang.id

        u.save()

        return u
