from datetime import timedelta

from django.urls import reverse
from django.utils import timezone
from rest_framework import status
from rest_framework.test import APITestCase

from .models import Subscription


class SubscriptionApiTests(APITestCase):
    def test_list_subscriptions_returns_empty_list(self):
        response = self.client.get(reverse("subscription_list"))

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data, [])

    def test_create_subscription(self):
        response = self.client.post(
            reverse("subscription_list"),
            {
                "subscription_name": "Test subscription",
                "amount": "12.50",
                "starting_date": "2026-01-01",
                "validity_months": 12,
                "end_date": "2027-01-01",
            },
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data["subscription_name"], "Test subscription")

    def test_list_subscriptions_orders_by_id_ascending(self):
        first = Subscription.objects.create(
            subscription_name="First subscription",
            amount="12.50",
            starting_date="2026-01-01",
            validity_months=12,
            end_date="2027-01-01",
        )
        Subscription.objects.create(
            subscription_name="Second subscription",
            amount="12.50",
            starting_date="2026-01-01",
            validity_months=12,
            end_date="2027-01-01",
        )
        Subscription.objects.filter(pk=first.pk).update(
            created_at=timezone.now() + timedelta(days=1)
        )

        response = self.client.get(reverse("subscription_list"))

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(
            [item["subscription_name"] for item in response.data],
            ["First subscription", "Second subscription"],
        )

    def test_list_deletes_expired_subscriptions_after_one_day(self):
        today = timezone.localdate()
        expired_past_grace_period = Subscription.objects.create(
            subscription_name="Expired past grace period",
            amount="12.50",
            starting_date=today - timedelta(days=30),
            validity_months=1,
            end_date=today - timedelta(days=2),
        )
        expired_within_grace_period = Subscription.objects.create(
            subscription_name="Expired within grace period",
            amount="12.50",
            starting_date=today - timedelta(days=30),
            validity_months=1,
            end_date=today - timedelta(days=1),
        )
        expires_today = Subscription.objects.create(
            subscription_name="Expires today",
            amount="12.50",
            starting_date=today - timedelta(days=30),
            validity_months=1,
            end_date=today,
        )

        response = self.client.get(reverse("subscription_list"))

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertFalse(
            Subscription.objects.filter(pk=expired_past_grace_period.pk).exists()
        )
        self.assertTrue(
            Subscription.objects.filter(pk=expired_within_grace_period.pk).exists()
        )
        self.assertTrue(Subscription.objects.filter(pk=expires_today.pk).exists())
        self.assertEqual(
            [item["subscription_name"] for item in response.data],
            ["Expired within grace period", "Expires today"],
        )

    def test_health_check_confirms_database_connection(self):
        response = self.client.get(reverse("health_check"))

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data, {"status": "ok"})
