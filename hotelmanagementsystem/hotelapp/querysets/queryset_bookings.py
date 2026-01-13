from django.db import models
from django.db.models.aggregates import Count
from django.db.models.functions import TruncMonth, TruncYear, TruncQuarter



class BookingQuerySet(models.QuerySet):
    def filter_by_user(self, user_id):
        return self.exclude(status_id=4).filter(customer__user_id=user_id).order_by("-updated_date")

    def get_room_count(self):
        from hotelapp.models import Room
        count = Room.objects.count()
        return count if count > 0 else 1

    def proportion_of_month(self):
        total_rooms = self.get_room_count()
        booked_rooms = self.annotate(month=TruncMonth('check_in')).values('month').annotate(
            booked_count=Count('rooms', distinct=True)).order_by('month')

        result = []
        for booked in booked_rooms:
            proportion = (booked['booked_count'] / total_rooms) * 100
            result.append({
                'month': booked['month'],
                'proportion': round(proportion, 2)
            })

        return result

    def proportion_of_year(self):
        total_rooms = self.get_room_count()
        booked_rooms = self.annotate(year=TruncYear('check_in')).values('year').annotate(
            booked_count=Count('rooms', distinct=True)).order_by('year')

        result = []
        for booked in booked_rooms:
            proportion = (booked['booked_count'] / total_rooms) * 100

            result.append({
                'year': booked['year'],
                'proportion': round(proportion, 2)
            })

        return result

    def proportion_of_quarter(self):
        total_rooms = self.get_room_count()
        booked_rooms = self.annotate(quarter=TruncQuarter('check_in')).values('quarter').annotate(
            booked_count=Count('rooms', distinct=True)).order_by('quarter')

        result = []
        for booked in booked_rooms:
            proportion = (booked['booked_count'] / total_rooms) * 100

            quarter_num = (booked['quarter'].month - 1) // 3 + 1

            result.append({
                'quarter': booked['quarter'],
                'quarter_num': quarter_num,
                'proportion': round(proportion, 2)
            })

        return result


