
from rest_framework.decorators import api_view, parser_classes
from rest_framework.parsers import JSONParser
from rest_framework.response import Response
from rest_framework import status

from .models import Subscription
from .serializers import SubscriptionSerializer


@api_view(['GET', 'POST'])
@parser_classes([JSONParser])
def subscription_list(request):

    if request.method == 'GET':

        subscriptions = Subscription.objects.all()

        serializer = SubscriptionSerializer(
            subscriptions,
            many=True
        )

        return Response(serializer.data)


    # POST - Add new subscription
    elif request.method == 'POST':

        serializer = SubscriptionSerializer(
            data=request.data
        )

        if serializer.is_valid():

            serializer.save()

            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )
