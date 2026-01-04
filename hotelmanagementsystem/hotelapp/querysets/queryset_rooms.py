from django.db import models
from django.db.models import Q

class RoomQuerySet(models.QuerySet):
    def available(self):
        return self.exclude(status_id=3)

    def filter_by_content(self, q):
        return self.filter(Q(type__name__icontains=q) | Q(description__icontains=q))

class RoomTypeQuerySet(models.QuerySet):
    def filter_by_content(self, q):
        return self.filter(Q(name__icontains=q) | Q(description__icontains=q))

    def filter_by_group(self, id):
        return self.filter(group_id=id)

    def filter_by_min_price(self, min_price):
        return self.filter(price__gte=min_price)

    def filter_by_max_price(self, max_price):
        return self.filter(price__lte=max_price)
