from collections import defaultdict

from django.db import models
from django.db.models import Q
from datetime import date, timedelta


class RoomQuerySet(models.QuerySet):
    def available(self):
        return self.exclude(status_id=3)

    def filter_by_content(self, q):
        return self.filter(Q(type__name__icontains=q) | Q(description__icontains=q))

    def filter_by_date(self, check_in, check_out):
        from hotelapp.models import BookingRoom
        busy_room_ids = BookingRoom.objects.filter(
            booking__check_in__lt=check_out,
            booking__check_out__gt=check_in
        ).values_list('room_id', flat=True)

        return self.exclude(id__in=busy_room_ids).distinct()

    def filter_room_busy(self):
        rooms = self.filter(
            booking_rooms__booking__check_out__gt=date.today()
        ).values(
            "booking_rooms__room_id",
            "booking_rooms__room__type_id",
            "booking_rooms__booking__check_in",
            "booking_rooms__booking__check_out"
        )

        if not rooms:
            return []

        room_busy_by_date = defaultdict(set)

        for room in rooms:
            current_date = room["booking_rooms__booking__check_in"]
            check_out = room["booking_rooms__booking__check_out"]
            room_id = room["booking_rooms__room_id"]

            while current_date < check_out:
                room_busy_by_date[current_date].add(room_id)
                current_date += timedelta(days=1)

        from hotelapp.models import Room
        total_rooms = Room.objects.filter(type_id=rooms[0]["booking_rooms__room__type_id"]).count()

        full_booked_date = [day for day, rooms in room_busy_by_date.items() if len(rooms) == total_rooms]

        return full_booked_date


class RoomTypeQuerySet(models.QuerySet):
    def filter_by_content(self, q):
        return self.filter(Q(name__icontains=q) | Q(description__icontains=q))

    def filter_by_group(self, id):
        return self.filter(group_id=id)

    def filter_by_min_price(self, min_price):
        return self.filter(price__gte=min_price)

    def filter_by_max_price(self, max_price):
        return self.filter(price__lte=max_price)