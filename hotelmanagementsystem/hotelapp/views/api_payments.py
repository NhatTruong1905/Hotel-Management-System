import hashlib
import hmac
import urllib.parse
from datetime import datetime
from django.conf import settings
from django.db import transaction
from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.decorators import action
from hotelapp.models import Payment, Booking, StatusBooking, StatusPayment, Invoice


class PaymentView(viewsets.ViewSet):
    @action(methods=['post'], url_path='vnpay-create', detail=False)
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
            'vnp_OrderType': 'other',
            'vnp_Locale': 'vn',
            'vnp_ReturnUrl': settings.VNPAY_CONFIG['vnp_ReturnUrl'],
            "vnp_IpAddr": request.META.get("HTTP_X_FORWARDED_FOR", request.META.get("REMOTE_ADDR")),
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

    @action(methods=['get'], url_path='vnpay-return', detail=False)
    def vnpay_return(self, request):
        try:
            inputData = request.GET.dict()

            if not inputData:
                return Response({'RspCode': '99', 'Message': 'Invalid request'}, status=status.HTTP_400_BAD_REQUEST)

            vnp_SecureHash = inputData.pop('vnp_SecureHash', None)
            inputData.pop('vnp_SecureHashType', None)

            sorted_inputData = sorted(inputData.items())
            query_string = urllib.parse.urlencode(sorted_inputData)

            secure_hash = hmac.new(
                settings.VNPAY_CONFIG['vnp_HashSecret'].encode(),
                query_string.encode(),
                hashlib.sha512
            ).hexdigest()

            if secure_hash == vnp_SecureHash:
                if inputData.get('vnp_ResponseCode') == "00":
                    txn_ref = inputData.get('vnp_TxnRef')
                    booking_id = txn_ref.split('_')[0]
                    amount_paid = int(inputData.get('vnp_Amount')) / 100

                    with transaction.atomic():
                        booking = Booking.objects.get(id=booking_id)

                        if booking.status_id != 2:
                            booking.status_id = 2
                            booking.save()

                            payment, _ = Payment.objects.get_or_create(booking=booking)
                            payment.status_id = 2
                            payment.save()

                            Invoice.objects.create(booking=booking, total=amount_paid)

                    return Response({'RspCode': '00', 'Message': 'Payment Success'})

                else:
                    return Response({'RspCode': '00', 'Message': 'Payment Failed/Cancelled'})
            else:
                return Response({'RspCode': '97', 'Message': 'Invalid Signature'}, status=status.HTTP_400_BAD_REQUEST)

        except Exception as e:
            print(f"Error VNPAY Return: {e}")
            return Response({'RspCode': '99', 'Message': 'Internal Error'},
                            status=status.HTTP_500_INTERNAL_SERVER_ERROR)
