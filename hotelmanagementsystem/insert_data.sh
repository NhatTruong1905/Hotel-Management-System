export DJANGO_SUPERUSER_USERNAME=admin
export DJANGO_SUPERUSER_EMAIL=admin@hotel.com
export DJANGO_SUPERUSER_PASSWORD=Admin@123

python manage.py createsuperuser --no-input || echo "SuperUser already exists!"

python manage.py shell <<EOF
from hotelapp.models import Role, StatusRoom, StatusBooking, StatusPayment, RoomType, Room, PaymentMethod, Service

roles = [
    'Admin',         # quản trị viên
    'Receptionist',  # lễ tân
    'Housekeeping',  # Nhân viên dọn phòng
    'Accountant',    # kế toán
    'Customer'       # khách hàng
]
for r in roles:
    Role.objects.get_or_create(role=r)

room_statuses = [
    'available',    # còn trống
    'occupied',     # đang có khách
    'cleaning',     # đang dọn dẹp
    'maintenance'   # đang bảo trì
]
for s in room_statuses:
    StatusRoom.objects.get_or_create(status=s)

booking_statuses = [
    'pending',      # chờ xác nhận
    'confirmed',    # đã xác nhận
    'checked-in',   # đã nhận phòng
    'checked-out',  # đã trả phòng
    'cancelled'     # đã hủy
]
for s in booking_statuses:
    StatusBooking.objects.get_or_create(status=s)

payment_statuses = [
    'unpaid',       # chưa thanh toán
    'paid',         # đã thanh toán
]
for s in payment_statuses:
    StatusPayment.objects.get_or_create(status=s)

payment_methods = [
    'cash',           # tiền mặt
    'bank Transfer',  # chuyển khoản
    'e-wallet'        # ví điện tử
]
for m in payment_methods:
    PaymentMethod.objects.get_or_create(name=m)

rt1, _ = RoomType.objects.get_or_create(
    type='Standard Single',
    defaults={'price': 500000, 'capacity': 1, 'number_of_beds': 1}
)
rt2, _ = RoomType.objects.get_or_create(
    type='Deluxe Double',
    defaults={'price': 1200000, 'capacity': 2, 'number_of_beds': 1}
)
rt3, _ = RoomType.objects.get_or_create(
    type='Family Suite',
    defaults={'price': 2500000, 'capacity': 4, 'number_of_beds': 2}
)

st_available = StatusRoom.objects.get(status='Available')
rooms_data = [
    ('P101', rt1), ('P102', rt1),
    ('P201', rt2), ('P202', rt2),
    ('P301', rt3)
]
for name, r_type in rooms_data:
    Room.objects.get_or_create(name=name, defaults={'type': r_type, 'status': st_available})

services = [
    ('Spa', 350000),             # dịch vụ thư giãn
    ('Airport Pick-up', 250000), # đón sân bay
    ('Laundry', 45000),          # giặt ủi
    ('Breakfast', 150000)        # bữa sáng buffet
]
for s_name, s_price in services:
    Service.objects.get_or_create(name=s_name, defaults={'price': s_price, 'active': True})

print("Insert data success!")
EOF