export DJANGO_SUPERUSER_USERNAME=admin
export DJANGO_SUPERUSER_EMAIL=admin@hotel.com
export DJANGO_SUPERUSER_PASSWORD=Admin@123

python manage.py createsuperuser --no-input || echo "SuperUser already exists!"
export PYTHONIOENCODING=utf-8
python manage.py shell -i python <<EOF
from hotelapp.models import Role, StatusRoom, StatusBooking, StatusPayment, RoomType, Room, PaymentMethod, Service

for r in ['Quản trị viên', 'Lễ tân', 'Nhân viên dọn phòng', 'Kế toán', 'Khách hàng']:
    Role.objects.get_or_create(role=r)

for s in ['Còn trống', 'Đang có khách', 'Đang dọn dẹp', 'Đang bảo trì']:
    StatusRoom.objects.get_or_create(status=s)

for s in ['Xác nhận giữ chỗ', 'Chờ xác nhận', 'Đã xác nhận', 'Đã nhận phòng', 'Đã trả phòng', 'Đã huỷ']:
    StatusBooking.objects.get_or_create(status=s)

for s in ['Chưa thanh toán', 'Đã thanh toán']:
    StatusPayment.objects.get_or_create(status=s)

for m in ['Tiền mặt', 'Chuyển khoản', 'Ví điện tử']:
    PaymentMethod.objects.get_or_create(name=m)

st_empty, _ = StatusRoom.objects.get_or_create(status='Còn trống')
rt_thuong, _ = RoomType.objects.get_or_create(name='Thường')
rt_vip, _ = RoomType.objects.get_or_create(name='Vip')

rtd_std_don, _ = RoomTypeDetail.objects.get_or_create(name='Tiêu chuẩn đơn', type=rt_thuong, defaults={
    'price': 450000, 'capacity': 2, 'number_of_beds': 1,
    'description': 'Thiết kế Urban tối giản, trang bị bàn làm việc chuyên dụng, phù hợp cho doanh nhân hoặc khách du lịch đơn hành.'
})
rtd_std_doi, _ = RoomTypeDetail.objects.get_or_create(name='Tiêu chuẩn đôi', type=rt_thuong, defaults={
    'price': 650000, 'capacity': 4, 'number_of_beds': 1,
    'description': 'Phòng đôi King-size ấm cúng, đầy đủ Smart TV và tiện nghi cơ bản cho kỳ nghỉ ngắn ngày.'
})
rtd_std_fam, _ = RoomTypeDetail.objects.get_or_create(name='Gia đình tiêu chuẩn', type=rt_thuong, defaults={
    'price': 1500000, 'capacity': 6, 'number_of_beds': 3,
    'description': 'Căn hộ gia đình ấm cúng với 3 giường đơn riêng biệt, khu vực sinh hoạt chung rộng rãi.'
})
rtd_pen_std, _ = RoomTypeDetail.objects.get_or_create(name='Penthouse tiêu chuẩn', type=rt_thuong, defaults={
    'price': 5000000, 'capacity': 8, 'number_of_beds': 4,
    'description': 'Trải nghiệm không gian áp mái rộng lớn với thiết kế thông tầng (Duplex), trang bị bếp hiện đại và phòng ăn lớn cho nhóm khách thượng lưu.'
})

rtd_vip_don, _ = RoomTypeDetail.objects.get_or_create(name='Sang trọng đơn', type=rt_vip, defaults={
    'price': 950000, 'capacity': 2, 'number_of_beds': 2,
    'description': 'Nội thất gỗ tự nhiên, hệ thống điều khiển thông minh bằng giọng nói và mini-bar cao cấp.'
})
rtd_vip_doi, _ = RoomTypeDetail.objects.get_or_create(name='Sang trọng đôi', type=rt_vip, defaults={
    'price': 1350000, 'capacity': 4, 'number_of_beds': 2,
    'description': 'Tầm nhìn Panorama bao quát thành phố, ban công riêng biệt lý tưởng để thưởng thức rượu vang.'
})
rtd_vip_fam, _ = RoomTypeDetail.objects.get_or_create(name='Gia đình sang trọng', type=rt_vip, defaults={
    'price': 3500000, 'capacity': 6, 'number_of_beds': 3,
    'description': 'Siêu phẩm nghỉ dưỡng gia đình tích hợp bồn tắm Jacuzzi và dịch vụ quản gia riêng biệt 24/7.'
})
rtd_pen_vip, _ = RoomTypeDetail.objects.get_or_create(name='Penthouse VIP', type=rt_vip, defaults={
    'price': 12000000, 'capacity': 10, 'number_of_beds': 5,
    'description': 'Biểu tượng của sự xa hoa tại tầng cao nhất. Sở hữu hồ bơi vô cực riêng, rạp chiếu phim tại gia, sân vườn Sky-garden và quản gia phục vụ riêng biệt.'
})

rooms_list = [
    ('A_T1_101_Thuong', rtd_std_don, 'Nằm cạnh sân vườn nội khu xanh mát, cực kỳ yên tĩnh.'),
    ('A_T1_102_Thuong', rtd_std_don, 'Cửa sổ lớn đón nắng bình minh, nội thất tối giản hiện đại.'),
    ('A_T1_103_Thuong', rtd_std_doi, 'Gần sảnh lễ tân, phù hợp cho khách có nhiều hành lý.'),
    ('A_T1_104_Thuong', rtd_std_doi, 'Hệ thống cách âm cao cấp đảm bảo sự riêng tư tuyệt đối.'),
    ('A_T1_105_Thuong', rtd_std_fam, 'Có lối đi riêng ra khu vực sân chơi trẻ em tầng trệt.'),
    ('A_T2_201_Thuong', rtd_std_don, 'Tầm nhìn hướng ra phố đi bộ lung linh về đêm.'),
    ('A_T2_202_Thuong', rtd_std_don, 'Thiết kế màu sắc trung tính tạo cảm giác thư giãn sâu.'),
    ('A_T2_203_Thuong', rtd_std_doi, 'Sở hữu ban công nhỏ ngắm nhìn toàn cảnh khu dân cư.'),
    ('A_T2_204_Thuong', rtd_std_doi, 'Góc nhìn hướng hồ bơi trung tâm, không gian rộng rãi.'),
    ('A_T2_205_Thuong', rtd_std_fam, 'Trang bị bộ sofa lớn tại khu vực sinh hoạt chung.'),
    ('B_T1_101_Vip', rtd_vip_don, 'Lối đi VIP riêng biệt, nội thất dát vàng tinh tế.'),
    ('B_T1_102_Vip', rtd_vip_don, 'Trang bị máy pha cà phê chuyên nghiệp và bồn tắm sứ cao cấp.'),
    ('B_T1_103_Vip', rtd_vip_doi, 'Tầm nhìn hồ bơi, rèm tự động và âm thanh vòm hiện đại.'),
    ('B_T1_104_Vip', rtd_vip_doi, 'Góc khuất yên tĩnh, lý tưởng cho kỳ nghỉ trăng mật.'),
    ('B_T1_105_Vip', rtd_vip_fam, 'Biệt thự tầng trệt với sân vườn và bếp nướng BBQ riêng.'),
    ('B_T2_201_Vip', rtd_vip_don, 'Hệ thống Smarthome cá nhân hóa nhiệt độ theo thói quen.'),
    ('B_T2_202_Vip', rtd_vip_don, 'Phong cách Tân cổ điển, tầm nhìn bao trọn di tích thành phố.'),
    ('B_T2_203_Vip', rtd_vip_doi, 'Giường tròn độc đáo, mang lại trải nghiệm nghỉ dưỡng khác biệt.'),
    ('B_T2_204_Vip', rtd_vip_doi, 'Ban công rộng nhất tầng 2, vị trí ngắm hoàng hôn đẹp nhất.'),
    ('B_T2_205_Vip', rtd_vip_fam, 'Suite gia đình với 2 phòng ngủ riêng biệt và phòng khách lớn.'),
    ('C_T3_301_Thuong', rtd_std_fam, 'Yên tĩnh tuyệt đối, tầm nhìn hướng núi hùng vĩ.'),
    ('C_T3_302_Thuong', rtd_std_fam, 'Khu vực bếp mini tiện lợi cho việc chuẩn bị đồ ăn nhẹ.'),
    ('C_T3_303_Vip', rtd_vip_fam, 'Căn hộ gia đình VIP với quầy bar mini hiện đại.'),
    ('C_T3_304_Vip', rtd_vip_fam, 'Thiết kế không gian mở với nội thất nhập khẩu từ Ý.'),
    ('C_T3_305_Vip', rtd_vip_fam, 'Tích hợp hệ thống giải trí cao cấp tại phòng khách.'),
    ('C_T4_401_Thuong', rtd_pen_std, 'Penthouse tiêu chuẩn: Thiết kế thông tầng với trần cao 6m, view thành phố.'),
    ('C_T4_402_Thuong', rtd_pen_std, 'Penthouse tiêu chuẩn: Không gian sống thượng lưu với sân vườn trên cao.'),
    ('C_T4_403_Vip', rtd_pen_vip, 'Penthouse VIP: Hồ bơi vô cực riêng biệt, đẳng cấp sống xa hoa.'),
    ('C_T4_404_Vip', rtd_pen_vip, 'Penthouse VIP: Rạp chiếu phim mini và phòng gym cá nhân tại phòng.'),
    ('C_T4_405_Vip', rtd_pen_vip, 'Penthouse VIP: Siêu phẩm áp mái với dịch vụ quản gia toàn năng 24/7.')
]

for name, rtd, desc in rooms_list:
    Room.objects.get_or_create(name=name,defaults={'type_detail': rtd, 'status': st_empty, 'description': desc})

print("Insert data success!")
EOF