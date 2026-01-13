import hashlib
import hmac
import urllib.parse
from datetime import datetime
from django.conf import settings
from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.decorators import action
from hotelapp.models import Payment, Booking


class PaymentView(viewsets.ViewSet):

    @action(methods=['post'], url_path='qr', detail=False)
    def create_payment(self, request):
        booking_id = request.data.get('booking_id')
        amount = request.data.get('amount')

        try:
            booking = Booking.objects.get(id=booking_id)
        except Booking.DoesNotExist:
            return Response({"error": "Không tìm thấy đơn đặt từ ID này"}, status=status.HTTP_404_NOT_FOUND)

        Payment.objects.update_or_create(booking=booking, defaults={'type_id': 3, 'status_id': 1})

        vnp_Params = {
            'vnp_Version': '2.1.0',
            'vnp_Command': 'pay',
            'vnp_TmnCode': settings.VNPAY_CONFIG['vnp_TmnCode'],
            'vnp_Amount': int(amount) * 100,
            'vnp_CurrCode': 'VND',
            'vnp_TxnRef': f"{booking_id}_{datetime.now().strftime('%H%M%S')}",
            'vnp_OrderInfo': f"Thanh toan cho booking {booking_id}",
            'vnp_OrderType': 'hotel_booking',
            'vnp_Locale': 'vn',
            'vnp_ReturnUrl': settings.VNPAY_CONFIG['vnp_ReturnUrl'],
            'vnp_IpAddr': request.META.get('REMOTE_ADDR'),
            'vnp_CreateDate': datetime.now().strftime('%Y%m%d%H%M%S'),
        }

        vnp_Params = dict(sorted(vnp_Params.items()))

        query_string = urllib.parse.urlencode(vnp_Params)
        secure_hash = hmac.new(
            settings.VNPAY_CONFIG['vnp_HashSecret'].encode(),
            query_string.encode(),
            hashlib.sha512
        ).hexdigest()

        payment_url = f"{settings.VNPAY_CONFIG['vnp_Url']}?{query_string}&vnp_SecureHash={secure_hash}"

        return Response({"payment_url": payment_url}, status=status.HTTP_200_OK)


