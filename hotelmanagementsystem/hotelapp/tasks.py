from celery import shared_task
from django.db import OperationalError

from hotelapp.models import Booking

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