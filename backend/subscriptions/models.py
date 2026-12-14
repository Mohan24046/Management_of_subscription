

from django.db import models

class Subscription(models.Model):
    subscription_name = models.CharField(max_length=150)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    starting_date = models.DateField()
    validity_months = models.IntegerField()
    end_date = models.DateField()
    created_at = models.DateTimeField(auto_now_add=True)
    auto_delete_eligible = models.BooleanField(default=True)

    def __str__(self):
        return self.subscription_name
    