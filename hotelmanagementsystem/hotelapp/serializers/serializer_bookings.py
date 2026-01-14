from datetime import datetime
from rest_framework import serializers
from django.utils import timezone

from hotelapp.models import Booking, BookingRoom, BookingService, Customer, StatusBooking, Room, Service
from hotelapp.utils import Validate
from .serializer_users import UserSerializer


class BookingRoomSerializer(serializers.ModelSerializer):
    class Meta:
        model = BookingRoom
        fields = ["room", "price_room"]


class BookingServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = BookingService
        fields = ["service", "price_service"]


class CustomerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Customer
        fields = ["full_name", "phone", "email", "user"]

    def validate_phone(self, value):
        if not Validate.phone(value):
            raise serializers.ValidationError("Phone number is invalid")
        return value

    def validate_email(self, value):
        if not Validate.email(value):
            raise serializers.ValidationError("Email number is invalid")
        return value


class BookingSerializer(serializers.ModelSerializer):
    booking_rooms = BookingRoomSerializer(many=True)
    booking_services = BookingServiceSerializer(many=True, required=False)
    customer = CustomerSerializer()

    class Meta:
        model = Booking
        fields = ["id", "check_in", "check_out", "status", "status_id", "booking_rooms", "booking_services", "customer",
                  "special_request", "created_date"]

    def to_representation(self, instance):
        data = super().to_representation(instance)
        data.pop("special_request")

        pk_rooms = [room["room"] for room in data["booking_rooms"]]
        pk_services = [service["service"] for service in data["booking_services"]]

        name_rooms = Room.objects.filter(pk__in=pk_rooms)
        name_services = Service.objects.filter(pk__in=pk_services)

        for i, room in enumerate(data["booking_rooms"]):
            room["name"] = name_rooms[i].name

        for i, service in enumerate(data["booking_services"]):
            service["name"] = name_services[i].name

        data["status"] = StatusBooking.objects.get(pk=data["status"]).status

        data["created_date"] = datetime.fromisoformat(data["created_date"]).strftime("%d-%m-%Y %H:%M:%S")

        return data

    def create(self, validated_data):
        rooms_data = validated_data.pop("booking_rooms")
        services_data = validated_data.pop("booking_services", [])
        customer_data = validated_data.pop("customer")

        customer, _ = Customer.objects.get_or_create(**customer_data)
        booking = Booking.objects.create(**validated_data, customer=customer, status=StatusBooking.objects.get(pk=1))

        for room in rooms_data:
            BookingRoom.objects.create(booking=booking, room=room["room"], price_room=room["price_room"])

        for service in services_data:
            BookingService.objects.create(booking=booking, service=service["service"],
                                          price_service=service["price_service"])

        return booking
