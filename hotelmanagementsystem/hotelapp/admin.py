from django.contrib import admin
from django.template.response import TemplateResponse
from django.urls import path
from .models import *
from django.utils.html import mark_safe


class RoomAdmin(admin.ModelAdmin):
    list_display = ['name', 'type', 'status']
    search_fields = ['name', 'status', 'type']
    list_filter = ['type__group__name']
    readonly_fields = ['image_room']

    def image_room(self, room):
        return mark_safe(
            f"<img src='{room.image.url}' alt='{room.name}' width='120px' />")


class RoomTypeAdmin(admin.ModelAdmin):
    list_display = ['name', 'group', 'price', 'capacity', 'number_of_beds']
    list_filter = ['price', 'number_of_beds']


class ServiceAdmin(admin.ModelAdmin):
    list_display = ['name', 'price', 'created_date', 'active']
    list_filter = ['price']
    list_editable = ['active']


class UserAdmin(admin.ModelAdmin):
    list_display = ['username', 'email', 'phone', 'role']
    list_filter = ['role__role']
    search_fields = ['username', 'phone', 'email']

    def get_form(self, request, obj=None, **kwargs):
        form = super().get_form(request, obj, **kwargs)

        if not request.user.is_superuser:
            permission_fields = ['is_superuser', 'is_staff', 'groups', 'user_permissions', 'last_login', 'date_joined']

            for p in permission_fields:
                if p in form.base_fields:
                    del form.base_fields[p]

        return form

    def save_model(self, request, obj, form, change):
        if change:
            if 'password' in form.changed_data:
                obj.set_password(obj.password)
        else:
            obj.set_password(obj.password)

        if not request.user.is_superuser:
            obj.is_staff = False
            obj.is_superuser = False

            if not obj.role:
                khach_hang = Role.objects.get(role='Khách hàng')
                obj.role = khach_hang

        super().save_model(request, obj, form, change)

    def has_module_permission(self, request):
        if not request.user.is_authenticated:
            return False

        if request.user.is_superuser:
            return True
        return request.user.role and request.user.role.role == 'Lễ tân'

    def has_view_permission(self, request, obj=None):
        if not request.user.is_authenticated:
            return False

        if request.user.is_superuser:
            return True
        return request.user.role and request.user.role.role == 'Lễ tân'

    def has_add_permission(self, request):
        if not request.user.is_authenticated:
            return False

        if request.user.is_superuser:
            return True
        return request.user.role and request.user.role.role == 'Lễ tân'

    def has_change_permission(self, request, obj=None):
        if not request.user.is_authenticated:
            return False

        if request.user.is_superuser:
            return True
        if obj and (obj.is_superuser or obj.is_staff):
            return False
        return request.user.role and request.user.role.role == 'Lễ tân'

    def has_delete_permission(self, request, obj=None):
        if not request.user.is_authenticated:
            return False

        return request.user.is_superuser


class CustomerAdmin(admin.ModelAdmin):
    list_display = ['full_name', 'phone', 'email']
    search_fields = ['full_name', 'phone']

    def formfield_for_foreignkey(self, db_field, request, **kwargs):
        if db_field.name == "user":
            kwargs["queryset"] = User.objects.filter(role__role='Khách hàng')

        return super().formfield_for_foreignkey(db_field, request, **kwargs)

    def has_module_permission(self, request):
        if not request.user.is_authenticated:
            return False

        return request.user.is_superuser or (request.user.role and request.user.role.role == 'Lễ tân')

    def has_view_permission(self, request, obj=None):
        if not request.user.is_authenticated:
            return False

        return request.user.is_superuser or (request.user.role and request.user.role.role == 'Lễ tân')

    def has_add_permission(self, request):
        if not request.user.is_authenticated:
            return False

        return request.user.is_superuser or (request.user.role and request.user.role.role == 'Lễ tân')

    def has_change_permission(self, request, obj=None):
        if not request.user.is_authenticated:
            return False

        return request.user.is_superuser or (request.user.role and request.user.role.role == 'Lễ tân')

    def has_delete_permission(self, request, obj=None):
        if not request.user.is_authenticated:
            return False

        return request.user.is_superuser or (request.user.role and request.user.role.role == 'Lễ tân')


class BookingServiceInline(admin.StackedInline):
    model = BookingService
    fields = ['service']
    extra = 0


class BookingRoomInline(admin.StackedInline):
    model = BookingRoom
    fields = ['room']
    extra = 0


class BookingAdmin(admin.ModelAdmin):
    list_display = ['customer', 'status', 'check_in', 'check_out', 'special_request']
    search_fields = ['status__status', 'customer__user__last_name']
    inlines = [BookingRoomInline, BookingServiceInline, ]

    def has_module_permission(self, request):
        if not request.user.is_authenticated:
            return False

        if request.user.is_superuser:
            return True
        if request.user.is_staff and request.user.role.role == "Lễ tân":
            return True
        return False

    def has_view_permission(self, request, obj=None):
        if not request.user.is_authenticated:
            return False

        if request.user.is_superuser:
            return True
        return request.user.role and request.user.role.role == 'Lễ tân'

    def has_add_permission(self, request):
        if not request.user.is_authenticated:
            return False

        if request.user.is_superuser:
            return True
        return request.user.role and request.user.role.role == 'Lễ tân'

    def has_change_permission(self, request, obj=None):
        if not request.user.is_authenticated:
            return False

        if request.user.is_superuser:
            return True
        return request.user.role and request.user.role.role == 'Lễ tân'

    def has_delete_permission(self, request, obj=None):
        if not request.user.is_authenticated:
            return False

        if request.user.is_superuser:
            return True
        return False

    def save_formset(self, request, form, formset, change):
        bookingform = formset.save(commit=False)

        for object in bookingform:
            if isinstance(object, BookingRoom):
                if not object.price_room and object.room and object.room.type:
                    object.price_room = object.room.type.price
            if isinstance(object, BookingService):
                if not object.price_service and object.service:
                    object.price_service = object.service.price

            object.save()

        formset.save_m2m()


class PaymentMethodAdmin(admin.ModelAdmin):
    list_display = ['name', 'active']


class PaymentAdmin(admin.ModelAdmin):
    list_display = ['type', 'booking', 'created_date', 'status']

    def has_module_permission(self, request):
        if not request.user.is_authenticated:
            return False

        if request.user.is_superuser:
            return True
        if request.user.is_staff and request.user.role.role == "Lễ tân":
            return True
        return False

    def has_view_permission(self, request, obj=None):
        if not request.user.is_authenticated:
            return False

        if request.user.is_superuser:
            return True
        return request.user.role and request.user.role.role == 'Lễ tân'

    def has_add_permission(self, request):
        if not request.user.is_authenticated:
            return False

        if request.user.is_superuser:
            return True
        return request.user.role and request.user.role.role == 'Lễ tân'

    def has_change_permission(self, request, obj=None):
        if not request.user.is_authenticated:
            return False

        if request.user.is_superuser:
            return True
        return request.user.role and request.user.role.role == 'Lễ tân'

    def has_delete_permission(self, request, obj=None):
        if not request.user.is_authenticated:
            return False

        if request.user.is_superuser:
            return True
        return False


class InvoiceAdmin(admin.ModelAdmin):
    list_display = ['total', 'created_date', 'booking']

    def has_module_permission(self, request):
        if not request.user.is_authenticated:
            return False

        if request.user.is_superuser:
            return True
        if request.user.is_staff and request.user.role.role == "Lễ tân":
            return True
        return False

    def has_view_permission(self, request, obj=None):
        if not request.user.is_authenticated:
            return False

        if request.user.is_superuser:
            return True
        return request.user.role and request.user.role.role == 'Lễ tân'

    def has_add_permission(self, request):
        if not request.user.is_authenticated:
            return False

        if request.user.is_superuser:
            return True
        return request.user.role and request.user.role.role == 'Lễ tân'

    def has_change_permission(self, request, obj=None):
        if not request.user.is_authenticated:
            return False

        if request.user.is_superuser:
            return True
        return request.user.role and request.user.role.role == 'Lễ tân'

    def has_delete_permission(self, request, obj=None):
        if not request.user.is_authenticated:
            return False

        if request.user.is_superuser:
            return True
        return False


class HotelManagementSystemAdminSite(admin.AdminSite):
    site_header = 'HỆ THỐNG QUẢN LÝ KHÁCH SẠN'

    def get_urls(self):
        return [path('hotel-stats/', self.stats_view)] + super().get_urls()

    def stats_view(self, request):
        room_full_propertion_of_month = Booking.objects.proportion_of_month()
        room_full_propertion_of_year = Booking.objects.proportion_of_year()
        room_full_propertion_of_quarter = Booking.objects.proportion_of_quarter()
        revenue_of_month = Invoice.objects.revenue_of_month()
        revenue_of_year = Invoice.objects.revenue_of_year()
        revenue_of_quarter = Invoice.objects.revenue_of_quarter()

        return TemplateResponse(request, 'admin/stats.html',
                                {"room_full_propertion_of_month": room_full_propertion_of_month,
                                 "room_full_propertion_of_year": room_full_propertion_of_year,
                                 "room_full_propertion_of_quarter": room_full_propertion_of_quarter,
                                 "revenue_of_month": revenue_of_month,
                                 "revenue_of_year": revenue_of_year,
                                 "revenue_of_quarter": revenue_of_quarter, })


admin_site = HotelManagementSystemAdminSite('hotelmanagement')

# Register your models here.
admin_site.register(Room, RoomAdmin)
admin_site.register(RoomType, RoomTypeAdmin)
admin_site.register(Service, ServiceAdmin)
admin_site.register(User, UserAdmin)
admin_site.register(Customer, CustomerAdmin)
admin_site.register(Booking, BookingAdmin)
admin_site.register(PaymentMethod, PaymentMethodAdmin)
admin_site.register(Payment, PaymentAdmin)
admin_site.register(Invoice, InvoiceAdmin)
