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

    def test_list_subscriptions_orders_oldest_first(self):
        older = Subscription.objects.create(
            subscription_name="Older subscription",
            amount="12.50",
            starting_date="2026-01-01",
            validity_months=12,
            end_date="2027-01-01",
        )
        Subscription.objects.create(
            subscription_name="Newer subscription",
            amount="12.50",
            starting_date="2026-01-01",
            validity_months=12,
            end_date="2027-01-01",
        )
        Subscription.objects.filter(pk=older.pk).update(
            created_at=timezone.now() - timedelta(days=1)
        )

        response = self.client.get(reverse("subscription_list"))

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(
            [item["subscription_name"] for item in response.data],
            ["Older subscription", "Newer subscription"],
        )

    def test_list_deletes_newly_expired_but_preserves_existing_expired(self):
        today = timezone.localdate()
        newly_expired = Subscription.objects.create(
            subscription_name="Newly expired",
            amount="12.50",
            starting_date=today - timedelta(days=30),
            validity_months=1,
            end_date=today - timedelta(days=1),
        )
        existing_expired = Subscription.objects.create(
            subscription_name="Existing expired",
            amount="12.50",
            starting_date=today - timedelta(days=30),
            validity_months=1,
            end_date=today - timedelta(days=1),
            auto_delete_eligible=False,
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
        self.assertFalse(Subscription.objects.filter(pk=newly_expired.pk).exists())
        self.assertTrue(Subscription.objects.filter(pk=existing_expired.pk).exists())
        self.assertTrue(Subscription.objects.filter(pk=expires_today.pk).exists())
        self.assertEqual(
            [item["subscription_name"] for item in response.data],
            ["Existing expired", "Expires today"],
        )

    def test_health_check_confirms_database_connection(self):
        response = self.client.get(reverse("health_check"))

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data, {"status": "ok"})
