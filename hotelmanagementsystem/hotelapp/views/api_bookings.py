from rest_framework import viewsets, generics, status, permissions
from rest_framework.response import Response
from hotelapp.models import Booking, BookingRoom, BookingService, Service, RoomType
from hotelapp.serializers import serializer_bookings
from datetime import datetime
from hotelapp.tasks import delete_booking, send_mail_booking

from hotelapp.serializers.serializer_bookings import BookingSerializer


class BookingViewSet(viewsets.ViewSet, generics.CreateAPIView, generics.ListAPIView):
    queryset = Booking.objects.all()
    serializer_class = serializer_bookings.BookingSerializer

    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        queryset = self.queryset.filter_by_user(user_id=self.request.user.id)
        return queryset

    def create(self, request, *args, **kwargs):
        format_time = "%Y-%m-%d"

        try:
            check_in = datetime.strptime(request.data.get("checkIn"), format_time).date()
            check_out = datetime.strptime(request.data.get("checkOut"), format_time).date()
        except Exception as ex:
            return Response({"error": str(ex)}, status=status.HTTP_400_BAD_REQUEST)

        try:
            number_rooms = request.data.get("numberRooms")
            rooms = RoomType.objects.get(pk=request.data.get("roomTypeId")).rooms.filter_by_date(
                check_in=check_in, check_out=check_out
            )
            if number_rooms > rooms.count():
                raise IndexError
            rooms = rooms[:number_rooms]
        except IndexError as error:
            return Response({"error": "Someone just booked a room", "id": "no_rooms"},
                            status=status.HTTP_400_BAD_REQUEST)

        customer = request.data.get("customer")
        customer["user"] = request.user.id
        special_request = request.data.get("specialRequest")

        try:
            data = {
                "check_in": check_in,
                "check_out": check_out,
                "booking_rooms": [{"room": room.id, "price_room": request.data.get("roomTypePrice")} for room in rooms],
                "booking_services": [{"service": service["id"], "price_service": service["price"]} for service in
                                     request.data.get("services")],
                "customer": customer,
                "special_request": special_request,
            }

            serializer = BookingSerializer(data=data)
            serializer.is_valid(raise_exception=True)
            instance = serializer.save()

            data["room_type"] = RoomType.objects.get(pk=request.data.get("roomTypeId")).name
            send_mail_booking.apply_async(kwargs={"data": data}, countdown=5)
            delete_booking.apply_async(kwargs={"id": instance.id}, countdown=(30 * 60))
        except Exception as ex:
            return Response({"error": str(ex)}, status=status.HTTP_400_BAD_REQUEST)

        return Response({"message": "success", "rooms": [room.name for room in rooms]},
                        status=status.HTTP_201_CREATED)
