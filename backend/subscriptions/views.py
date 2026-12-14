from datetime import timedelta

from django.db import DatabaseError, connection
from django.utils import timezone
from rest_framework import status
from rest_framework.decorators import api_view, parser_classes
from rest_framework.parsers import JSONParser
from rest_framework.response import Response

from .models import Subscription
from .serializers import SubscriptionSerializer


@api_view(["GET", "POST"])
@parser_classes([JSONParser])
def subscription_list(request):
    if request.method == "GET":
        Subscription.objects.filter(
            end_date__lt=timezone.localdate() - timedelta(days=1),
        ).delete()
        subscriptions = Subscription.objects.all().order_by("created_at", "id")
        serializer = SubscriptionSerializer(subscriptions, many=True)
        return Response(serializer.data)

    serializer = SubscriptionSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["GET"])
def health_check(_request):
    try:
        with connection.cursor() as cursor:
            cursor.execute("SELECT 1")
            cursor.fetchone()
    except DatabaseError:
        return Response(
            {"status": "unavailable"},
            status=status.HTTP_503_SERVICE_UNAVAILABLE,
        )

    return Response({"status": "ok"})
