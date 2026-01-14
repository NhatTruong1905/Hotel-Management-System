from datetime import datetime

from celery import shared_task
from django.core.mail import EmailMultiAlternatives
from django.db import OperationalError
from django.template.loader import render_to_string

from hotelapp.models import Booking, Room, Service
from hotelmanagementsystem import settings


@shared_task(bind=True, acks_late=True)
def delete_booking(self, id):
    try:
        booking = Booking.objects.get(pk=id)
        if booking.status_id == 1:
            booking.delete()
        print(f"Deleted booking id: {id}\ncustomer\n fullname: {booking.customer.full_name}\n phone: {booking.customer.phone}\n email: {booking.customer.email}\n")
    except Booking.DoesNotExist:
        print(f"Booking with id {id} does not exist")
    except OperationalError:
        print("Retry...")
        raise self.retry(countdown=5, max_retries=3)


@shared_task(bind=True, acks_late=True)
def send_mail_booking(self, data):
    try:
        check_in = data['check_in']
        check_out = data['check_out']
        days = (check_out - check_in).days
        total_rooms = 0
        total_services = 0

        pk_rooms = [room["room"] for room in data["booking_rooms"]]
        pk_services = [service["service"] for service in data["booking_services"]]

        name_rooms = Room.objects.filter(pk__in=pk_rooms)
        name_services = Service.objects.filter(pk__in=pk_services)

        for i, room in enumerate(data["booking_rooms"]):
            room["name"] = name_rooms[i].name
            total_rooms += room["price_room"] * days
            room["total_price"] = room["price_room"] * days

        for i, service in enumerate(data["booking_services"]):
            service["name"] = name_services[i].name
            total_services += service["price_service"]

        context = {
            'customer_name': data["customer"]["full_name"],
            'check_in': datetime.strftime(check_in, "%d-%m-%Y"),
            'check_out': datetime.strftime(check_out, "%d-%m-%Y"),
            'rooms': data['booking_rooms'],
            'services': data['booking_services'],
            'total_price': "{:,.0f}".format(total_rooms + total_services),
            'days': days,
            'room_type': data["room_type"],
            'special_request': data["special_request"],
        }

        html_content = render_to_string('emails/booking_confirm.html', context)

        email = EmailMultiAlternatives(
            subject=f"Xác nhận đặt phòng",
            body="Vui lòng xem chi tiết trong email HTML",
            from_email=settings.DEFAULT_FROM_EMAIL,
            to=[data["customer"]["email"]],
        )
        email.attach_alternative(html_content, "text/html")
        email.send()
        print("Send mail success")
    except Exception as exc:
        raise self.retry(exc=exc, countdown=60*3, max_retries=3)