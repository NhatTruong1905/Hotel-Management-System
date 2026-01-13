from rest_framework import serializers

from hotelapp.models import Booking, BookingRoom, BookingService, Customer, StatusBooking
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
        fields = ["check_in", "check_out", "status", "booking_rooms", "booking_services", "customer", "special_request"]

    def create(self, validated_data):
        rooms_data = validated_data.pop("booking_rooms")
        services_data = validated_data.pop("booking_services", [])
        customer_data = validated_data.pop("customer")

        customer, _ = Customer.objects.get_or_create(**customer_data)
        booking = Booking.objects.create(**validated_data, customer=customer, status=StatusBooking.objects.get(pk=1))

        for room in rooms_data:
            BookingRoom.objects.create(booking=booking, room=room["room"], price_room=room["price_room"])

        for service in services_data:
            BookingService.objects.create(booking=booking, service=service["service"], price_service=service["price_service"])


        return booking
