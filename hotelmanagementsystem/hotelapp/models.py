from django.contrib.auth.models import AbstractUser
from django.db import models

class Role(models.Model):
    role = models.CharField(max_length=50)

class StatusRoom(models.Model):
    status = models.CharField(max_length=50)

class StatusBooking(models.Model):
    status = models.CharField(max_length=50)

class RoomType(models.Model):
    type = models.CharField(max_length=50)
    price = models.FloatField()

class RoomSize(models.Model):
    size = models.CharField(max_length=50)

class NumberBed(models.Model):
    number = models.IntegerField()
    room_size = models.ForeignKey(RoomSize, on_delete=models.CASCADE)
    price = models.FloatField()

class Room(models.Model):
    type = models.ForeignKey(RoomType, on_delete=models.SET_NULL, null=True)
    number_bed = models.ForeignKey(NumberBed, on_delete=models.SET_NULL, null=True)
    status = models.ForeignKey(StatusRoom, on_delete=models.SET_NULL, null=True)

class Service(models.Model):
    name = models.CharField(max_length=100)
    price = models.FloatField()
    active = models.BooleanField(default=True)

class User(AbstractUser):
    role = models.ForeignKey(Role, on_delete=models.SET_NULL, null=True)

class Customer(models.Model):
    user = models.OneToOneField(User, on_delete=models.SET_NULL, null=True)
    first_name = models.CharField(max_length=50)
    last_name = models.CharField(max_length=50)
    special_request = models.TextField(null=True, blank=True)
    phone = models.CharField(max_length=15)
    email = models.EmailField()
    address = models.TextField(null=False)

class PaymentType(models.Model):
    type = models.CharField(max_length=50)
    active = models.BooleanField(default=True)

class Payment(models.Model):
    type = models.ForeignKey(PaymentType, on_delete=models.SET_NULL, null=True)
    created_date = models.DateTimeField(auto_now_add=True)
    booking = models.OneToOneField("Booking", on_delete=models.SET_NULL, null=True)

class Invoice(models.Model):
    total = models.FloatField()
    payment = models.ForeignKey(Payment, on_delete=models.SET_NULL, null=True)
    created_date = models.DateTimeField(auto_now_add=True)

class Booking(models.Model):
    room = models.ManyToManyField(Room, through="BookingRoom")
    service = models.ManyToManyField(Service, through='BookingService')
    customer = models.ForeignKey(Customer, on_delete=models.SET_NULL, null=True)
    status = models.ForeignKey(StatusBooking, on_delete=models.SET_NULL, null=True)

class BookingService(models.Model):
    booking = models.ForeignKey(Booking, on_delete=models.SET_NULL, null=True)
    service = models.ForeignKey(Service, on_delete=models.SET_NULL, null=True)
    price_service = models.FloatField()

class BookingRoom(models.Model):
    booking = models.ForeignKey(Booking, on_delete=models.SET_NULL, null=True)
    room = models.ForeignKey(Room, on_delete=models.SET_NULL, null=True)
    price_room = models.FloatField()
    check_in = models.DateField()
    check_out = models.DateField()



