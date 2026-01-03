from django.db import models

class RoomQuerySet(models.QuerySet):
    def available(self):
        return self.filter(status=1)