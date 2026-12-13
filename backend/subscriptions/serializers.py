
from rest_framework import serializers
from django.utils import timezone
from .models import Subscription


class SubscriptionSerializer(serializers.ModelSerializer):

    remaining_days = serializers.SerializerMethodField()
    expiry_status = serializers.SerializerMethodField()

    class Meta:
        model = Subscription
        fields = [
            "id",
            "subscription_name",
            "amount",
            "starting_date",
            "validity_months",
            "end_date",
            "created_at",
            "remaining_days",
            "expiry_status",
        ]

    # Calculate remaining days
    def get_remaining_days(self, obj):
        today = timezone.localdate()
        return (obj.end_date - today).days

    # Determine expiry status
    def get_expiry_status(self, obj):
        days = self.get_remaining_days(obj)

        if days < 0:
            return "Expired"
        elif days == 0:
            return "Expires Today"
        elif days <= 1:
            return "Critical"
        elif days <= 5:
            return "Urgent"
        elif days <= 10:
            return "Warning"
        elif days <= 15:
            return "Upcoming"
        else:
            return "Active"