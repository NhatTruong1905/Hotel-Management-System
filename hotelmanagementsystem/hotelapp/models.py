from django.contrib.auth.models import AbstractUser
from cloudinary.models import CloudinaryField
from django.db import models

class Role(models.Model):
    role = models.CharField(max_length=50, unique=True)

class StatusRoom(models.Model):
    status = models.CharField(max_length=50, unique=True)

class StatusBooking(models.Model):
    status = models.CharField(max_length=50, unique=True)

class StatusPayment(models.Model):
    status = models.CharField(max_length=50, unique=True)

class RoomType(models.Model):
    name = models.CharField(max_length=50, unique=True)

class RoomTypeDetail(models.Model):
    name = models.CharField(max_length=50, unique=True)
    price = models.FloatField()
    description = models.TextField(null=True, blank=True)
    capacity = models.IntegerField(default=2)
    number_of_beds = models.IntegerField(default=1)
    type = models.ForeignKey(RoomType, on_delete=models.CASCADE, null=True, related_name='details')

class Room(models.Model):
    name = models.CharField(max_length=50, unique=True)
    type_detail = models.ForeignKey(RoomTypeDetail, on_delete=models.SET_NULL, null=True, related_name='rooms')
    status = models.ForeignKey(StatusRoom, on_delete=models.SET_NULL, null=True)
    image = CloudinaryField(default="https://res.cloudinary.com/dt1pa28g2/image/upload/v1767291496/image-room_hyezps.jpg")
    description = models.TextField(null=True, blank=True)

class Service(models.Model):
    name = models.CharField(max_length=100, unique=True)
    price = models.FloatField()
    active = models.BooleanField(default=True)
    created_date = models.DateTimeField(auto_now_add=True)
    updated_date = models.DateTimeField(auto_now=True)

class User(AbstractUser):
    avatar = CloudinaryField(default='https://res.cloudinary.com/dt1pa28g2/image/upload/v1767275818/avatar-django_ayq31s.jpg')
    role = models.ForeignKey(Role, on_delete=models.SET_NULL, null=True)
    phone = models.CharField(max_length=15)
    address = models.TextField(null=False)

class Customer(models.Model):
    user = models.OneToOneField(User, on_delete=models.SET_NULL, null=True)
    special_request = models.TextField(null=True, blank=True)

class PaymentMethod(models.Model):
    name = models.CharField(max_length=50, unique=True)
    active = models.BooleanField(default=True)

class Payment(models.Model):
    type = models.ForeignKey(PaymentMethod, on_delete=models.SET_NULL, null=True)
    created_date = models.DateTimeField(auto_now_add=True)
    booking = models.OneToOneField("Booking", on_delete=models.SET_NULL, null=True)
    status = models.ForeignKey(StatusPayment, on_delete=models.SET_NULL, null=True)

class Invoice(models.Model):
    total = models.FloatField()
    payment = models.ForeignKey(Payment, on_delete=models.SET_NULL, null=True)
    created_date = models.DateTimeField(auto_now_add=True)

class Booking(models.Model):
    room = models.ManyToManyField(Room, through="BookingRoom")
    service = models.ManyToManyField(Service, through='BookingService')
    customer = models.ForeignKey(Customer, on_delete=models.SET_NULL, null=True)
    status = models.ForeignKey(StatusBooking, on_delete=models.SET_NULL, null=True)
    adults = models.IntegerField()
    children = models.IntegerField()

class BookingService(models.Model):
    booking = models.ForeignKey(Booking, on_delete=models.CASCADE, null=True)
    service = models.ForeignKey(Service, on_delete=models.CASCADE, null=True)
    price_service = models.FloatField()
    created_date = models.DateTimeField(auto_now_add=True)

class BookingRoom(models.Model):
    booking = models.ForeignKey(Booking, on_delete=models.CASCADE, null=True)
    room = models.ForeignKey(Room, on_delete=models.CASCADE, null=True)
    price_room = models.FloatField()
    check_in = models.DateField()
    check_out = models.DateField()
    created_date = models.DateTimeField(auto_now_add=True)



