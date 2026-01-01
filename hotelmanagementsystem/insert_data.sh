export DJANGO_SUPERUSER_USERNAME=admin
export DJANGO_SUPERUSER_EMAIL=admin@hotel.com
export DJANGO_SUPERUSER_PASSWORD=Admin@123

python manage.py createsuperuser --no-input || echo "SuperUser already exists!"

python manage.py shell <<EOF
from hotelapp.models import Role, StatusRoom, StatusBooking, StatusPayment, RoomType, Room, PaymentMethod, Service

roles = ['Quản trị viên', 'Lễ tân', 'Nhân viên dọn phòng', 'Kế toán', 'Khách hàng' ]
for r in roles:
    Role.objects.get_or_create(role=r)

room_statuses = ['Còn trống', 'Đang có khách', 'Đang dọn dẹp', 'Đang bảo trì']
for s in room_statuses:
    StatusRoom.objects.get_or_create(status=s)

booking_statuses = ['Xác nhận giữ chỗ', 'Chờ xác nhận', 'Đã xác nhận', 'Đã nhận phòng', 'Đã trả phòng', 'Đã huỷ']
for s in booking_statuses:
    StatusBooking.objects.get_or_create(status=s)

payment_statuses = ['Chưa thanh toán', 'Đã thanh toán']
for s in payment_statuses:
    StatusPayment.objects.get_or_create(status=s)

payment_methods = ['Tiền mặt', 'Chuyển khoản', 'Ví điện tử']
for m in payment_methods:
    PaymentMethod.objects.get_or_create(name=m)

rt1, _ = RoomType.objects.get_or_create(type='Phòng tiêu chuẩn đơn', defaults={'price': 500000, 'capacity': 1, 'number_of_beds': 1})
rt2, _ = RoomType.objects.get_or_create(type='Phòng sang trọng đôi', defaults={'price': 1200000, 'capacity': 2, 'number_of_beds': 1})
rt3, _ = RoomType.objects.get_or_create(type='Phòng cho gia đình', defaults={'price': 2500000, 'capacity': 4, 'number_of_beds': 2})

st_available = StatusRoom.objects.get(status='Còn trống')
rooms_data = [('P101', rt1), ('P102', rt1), ('P103', rt2), ('105', rt2), ('P201', rt3), ('P202', rt1), ('P203', rt1), ('P301', rt2), ('P302', rt2), ('P303', rt3) ]
for name, r_type in rooms_data:
    Room.objects.get_or_create(name=name, defaults={'type': r_type, 'status': st_available})

services = [('Spa', 350000), ('Đón sân bay', 250000), ('Giặt ủi', 45000), ('Bữa sáng buffet', 150000)]
for s_name, s_price in services:
    Service.objects.get_or_create(name=s_name, defaults={'price': s_price, 'active': True})

print("Insert data success!")
EOF