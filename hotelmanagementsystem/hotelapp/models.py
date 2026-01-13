from django.contrib.auth.models import AbstractUser
from cloudinary.models import CloudinaryField
from django.db import models

import hotelapp.querysets.queryset_invoices
from hotelapp.querysets import queryset_rooms, queryset_bookings


class Role(models.Model):
    role = models.CharField(max_length=50, unique=True)

    def __str__(self):
        return self.role


class StatusRoom(models.Model):
    status = models.CharField(max_length=50, unique=True)

    def __str__(self):
        return self.status


class StatusBooking(models.Model):
    status = models.CharField(max_length=50, unique=True)

    def __str__(self):
        return self.status


class StatusPayment(models.Model):
    status = models.CharField(max_length=50, unique=True)

    def __str__(self):
        return self.status


class RoomGroup(models.Model):
    name = models.CharField(max_length=50, unique=True)

    def __str__(self):
        return self.name


class RoomType(models.Model):
    name = models.CharField(max_length=50, unique=True)
    price = models.FloatField()
    description = models.TextField(null=True, blank=True)
    capacity = models.IntegerField(default=2)
    number_of_beds = models.IntegerField(default=1)
    group = models.ForeignKey(RoomGroup, on_delete=models.SET_NULL, null=True, related_name='types')
    image = CloudinaryField(
        default="https://res.cloudinary.com/dt1pa28g2/image/upload/v1767291496/image-room_hyezps.jpg")

    objects = queryset_rooms.RoomTypeQuerySet.as_manager()

    def __str__(self):
        return self.name


class Room(models.Model):
    name = models.CharField(max_length=50, unique=True)
    type = models.ForeignKey(RoomType, on_delete=models.PROTECT, null=True, related_name='rooms')
    status = models.ForeignKey(StatusRoom, on_delete=models.PROTECT, null=True)
    image = CloudinaryField(
        default="https://res.cloudinary.com/dt1pa28g2/image/upload/v1767291496/image-room_hyezps.jpg")
    description = models.TextField(null=True, blank=True)

    objects = queryset_rooms.RoomQuerySet.as_manager()

    def __str__(self):
        return self.name


class Service(models.Model):
    name = models.CharField(max_length=100, unique=True)
    price = models.FloatField()
    active = models.BooleanField(default=True)
    created_date = models.DateTimeField(auto_now_add=True)
    updated_date = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name


class User(AbstractUser):
    avatar = CloudinaryField(default='https://res.cloudinary.com/dt1pa28g2/image/upload/v1766002622/avt_doctor_um1ddj_c_fill_w_128_h_128_v6f3ny.jpg')
    role = models.ForeignKey(Role, on_delete=models.PROTECT, null=True)
    phone = models.CharField(max_length=15)
    address = models.TextField(null=False)

    def __str__(self):
        return self.first_name + " " + self.last_name


class Customer(models.Model):
    user = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name="customers")
    full_name = models.CharField(max_length=50, null=False)
    email = models.EmailField(null=False)
    phone = models.CharField(max_length=15, null=False)

    def __str__(self):
        return self.full_name


class PaymentMethod(models.Model):
    name = models.CharField(max_length=50, unique=True)
    active = models.BooleanField(default=True)

    def __str__(self):
        return self.name


class Payment(models.Model):
    type = models.ForeignKey(PaymentMethod, on_delete=models.SET_NULL, null=True)
    created_date = models.DateTimeField(auto_now_add=True)
    booking = models.OneToOneField("Booking", on_delete=models.PROTECT, null=True)
    status = models.ForeignKey(StatusPayment, on_delete=models.SET_NULL, null=True)

    def __str__(self):
        return f"{self.booking} - {self.status}"


class Invoice(models.Model):
    total = models.FloatField()
    booking = models.ForeignKey("Booking", on_delete=models.PROTECT, null=True)
    created_date = models.DateTimeField(auto_now_add=True)

    objects = hotelapp.querysets.queryset_invoices.InvoiceQuerySet.as_manager()


class Booking(models.Model):
    rooms = models.ManyToManyField(Room, through="BookingRoom")
    services = models.ManyToManyField(Service, through='BookingService')
    customer = models.ForeignKey(Customer, on_delete=models.SET_NULL, null=True, related_name='bookings')
    status = models.ForeignKey(StatusBooking, on_delete=models.SET_NULL, null=True)
    check_in = models.DateField()
    check_out = models.DateField()
    special_request = models.TextField(null=True, blank=True)
    created_date = models.DateTimeField(auto_now_add=True)
    updated_date = models.DateTimeField(auto_now=True)

    objects = queryset_bookings.BookingQuerySet.as_manager()

    def __str__(self):
        return f"Khách hàng {self.customer}"


class BookingService(models.Model):
    booking = models.ForeignKey(Booking, on_delete=models.CASCADE, null=True, related_name="booking_services")
    service = models.ForeignKey(Service, on_delete=models.CASCADE, null=True)
    price_service = models.FloatField(blank=True, null=True)
    created_date = models.DateTimeField(auto_now_add=True)


class BookingRoom(models.Model):
    booking = models.ForeignKey(Booking, on_delete=models.CASCADE, null=True, related_name="booking_rooms")
    room = models.ForeignKey(Room, on_delete=models.CASCADE, null=True, related_name='booking_rooms')
    price_room = models.FloatField(blank=True, null=True)
    created_date = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Phòng của {self.booking.customer}"
