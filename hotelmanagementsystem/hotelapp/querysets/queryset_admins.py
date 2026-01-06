# from django.db import models
# from django.db.models.aggregates import Count
# from django.db.models.functions import TruncMonth, TruncYear, TruncQuarter
#
# from hotelapp.models import Room
#
#
# class RoomFullProportionQuerySet(models.QuerySet):
#     def proportion_of_month(self):
#         total_rooms = Room.objects.count()
#         booked_rooms = self.annotate(month=TruncMonth('check_in')).values('month').annotate(
#             booked_count=Count('room', distinct=True)).order_by('month')
#
#         result = []
#         for booked in booked_rooms:
#             proportion = (booked['booked_count'] / total_rooms) * 100
#             result.append({
#                 'month': booked['month'],
#                 'percent': round(proportion, 2)
#             })
#
#         return result
#
#     def proportion_of_year(self):
#         total_rooms = Room.objects.count()
#         booked_rooms = self.annotate(year=TruncYear('check_in')).values('year').annotate(
#             booked_count=Count('room', distinct=True)).order_by('year')
#
#         result = []
#         for booked in booked_rooms:
#             proportion = (booked['booked_count'] / total_rooms) * 100
#
#             result.append({
#                 'year': booked['year'],
#                 'percent': round(proportion, 2)
#             })
#
#         return result
#
#     def proportion_of_quarter(self):
#         total_rooms = Room.objects.count()
#         booked_rooms = self.annotate(quarter=TruncQuarter('check_in')).values('quarter').annotate(
#             booked_count=Count('room', distinct=True)).order_by('quarter')
#
#         result = []
#         for booked in booked_rooms:
#             proportion = (booked['booked_count'] / total_rooms) * 100
#
#             result.append({
#                 'quarter': booked['quarter'],
#                 'percent': round(proportion, 2)
#             })
#
#         return result
