from django.contrib import admin
from django.forms.widgets import ClearableFileInput

from .models import *
from django.utils.html import mark_safe


class RoomAdmin(admin.ModelAdmin):
    list_display = ['name', 'type_detail', 'status']
    search_fields = ['name', 'status__status', 'type_detail__type']
    list_filter = ['type_detail__type']
    readonly_fields = ['image_room']

    def image_room(self, room):
        return mark_safe(
            f"<img src='{room.image.url}' alt='{room.name}' width='120px' />")


class RoomTypeDetailAdmin(admin.ModelAdmin):
    list_display = ['name', 'type', 'price', 'capacity', 'number_of_beds']
    list_filter = ['price', 'number_of_beds']


class ServiceAdmin(admin.ModelAdmin):
    list_display = ['name', 'price', 'created_date', 'active']
    list_filter = ['price']
    list_editable = ['active']


class UserAdmin(admin.ModelAdmin):
    list_display = ['username', 'email', 'phone', 'role']
    list_filter = ['role__role']
    search_fields = ['username', 'phone', 'email']

    def save_model(self, request, obj, form, change):
        if change:
            if 'password' in form.changed_data:
                obj.set_password(obj.password)
        else:
            obj.set_password(obj.password)

        super().save_model(request, obj, form, change)


class CustomerAdmin(admin.ModelAdmin):
    list_display = ['user__first_name', 'user__last_name', 'user__phone', 'user__address', 'special_request']
    search_fields = ['user__phone']


class BookingServiceInline(admin.StackedInline):
    model = BookingService
    fields = ['service']
    extra = 0


class BookingRoomInline(admin.StackedInline):
    model = BookingRoom
    fields = ['room', 'check_in', 'check_out']
    extra = 0


class BookingAdmin(admin.ModelAdmin):
    list_display = ['customer', 'adults', 'children', 'status']
    search_fields = ['status__status', 'customer__user__last_name']
    inlines = [BookingRoomInline, BookingServiceInline, ]

    def save_formset(self, request, form, formset, change):
        bookingform = formset.save(commit=False)

        for object in bookingform:
            if isinstance(object, BookingRoom):
                if not object.price_room and object.room and object.room.type_detail:
                    object.price_room = object.room.type_detail.price
            if isinstance(object, BookingService):
                if not object.price_service and object.service:
                    object.price_service = object.service.price

            object.save()

        formset.save_m2m()


class PaymentMethodAdmin(admin.ModelAdmin):
    list_display = ['name', 'active']


class PaymentAdmin(admin.ModelAdmin):
    list_display = ['type', 'booking', 'created_date', 'status']


class InvoiceAdmin(admin.ModelAdmin):
    list_display = ['payment__booking', 'total', 'created_date']


class HotelManagementSystemAdminSite(admin.AdminSite):
    site_header = 'HỆ THỐNG QUẢN LÝ KHÁCH SẠN'


admin_site = HotelManagementSystemAdminSite('hotelmanagement')

# Register your models here.
admin_site.register(Room, RoomAdmin)
admin_site.register(RoomTypeDetail, RoomTypeDetailAdmin)
admin_site.register(Service, ServiceAdmin)
admin_site.register(User, UserAdmin)
admin_site.register(Customer, CustomerAdmin)
admin_site.register(Booking, BookingAdmin)
admin_site.register(PaymentMethod, PaymentMethodAdmin)
admin_site.register(Payment, PaymentAdmin)
admin_site.register(Invoice, InvoiceAdmin)
