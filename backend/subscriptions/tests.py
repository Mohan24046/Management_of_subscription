from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase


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

    def test_health_check_confirms_database_connection(self):
        response = self.client.get(reverse("health_check"))

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data, {"status": "ok"})
