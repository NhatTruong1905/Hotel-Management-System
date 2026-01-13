from django.db import models
from django.db.models import Sum
from django.db.models.functions import TruncMonth, TruncYear, TruncQuarter


class InvoiceQuerySet(models.QuerySet):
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
