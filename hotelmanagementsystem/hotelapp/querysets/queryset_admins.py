from django.db import models
from django.db.models.aggregates import Count, Sum
from django.db.models.functions import TruncMonth, TruncYear, TruncQuarter
from django.apps import apps


class RoomFullProportionQuerySet(models.QuerySet):
    # count = Room.objects.count()

    def get_room_count(self):
        room = apps.get_model('hotelapp', 'Room')
        count = room.objects.count()
        return count if count > 0 else 1

    def proportion_of_month(self):
        total_rooms = self.get_room_count()
        booked_rooms = self.annotate(month=TruncMonth('check_in')).values('month').annotate(
            booked_count=Count('room', distinct=True)).order_by('month')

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
            booked_count=Count('room', distinct=True)).order_by('year')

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
            booked_count=Count('room', distinct=True)).order_by('quarter')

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


class RevenueQuerySet(models.QuerySet):
    def revenue_of_month(self):
        revenue_month = self.annotate(month=TruncMonth('created_date')).values('month').annotate(
            total_revenue=Sum('total')).order_by(
            'month')

        result = []
        for r in revenue_month:
            total = (r['total_revenue'])
            result.append({
                'month': r['month'],
                'total': total
            })

        return result

    def revenue_of_year(self):
        revenue_year = self.annotate(year=TruncYear('created_date')).values('year').annotate(
            total_revenue=Sum('total')).order_by(
            'year')

        result = []
        for r in revenue_year:
            total = (r['total_revenue'])
            result.append({
                'year': r['year'],
                'total': total
            })

        return result

    def revenue_of_quarter(self):
        revenue_year = self.annotate(quarter=TruncQuarter('created_date')).values('quarter').annotate(
            total_revenue=Sum('total')).order_by(
            'quarter')

        result = []
        for r in revenue_year:
            total = (r['total_revenue'])
            quarter_num = (r['quarter'].month - 1) // 3 + 1

            result.append({
                'quarter': r['quarter'],
                'quarter_num': quarter_num,
                'total': total
            })

        return result
