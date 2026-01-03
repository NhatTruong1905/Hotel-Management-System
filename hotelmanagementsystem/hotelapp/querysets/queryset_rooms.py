from django.db import models
from django.db.models import Q

class RoomQuerySet(models.QuerySet):
    def available(self):
        return self.filter(status=1)

    def filter_by_group(self, id):
        return self.filter(type__group_id=id)

    def filter_by_type(self, id):
        return self.filter(type_id=id)

    def filter_by_content(self, q):
        return self.filter(Q(type__name__icontains=q) | Q(description__icontains=q))

    def filter_by_price_min(self, price):
        return self.filter(type__price__gte=price)

    def filter_by_price_max(self, price):
        return self.filter(type__price__lte=price)