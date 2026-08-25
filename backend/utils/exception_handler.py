from rest_framework.views import exception_handler
from rest_framework.response import Response
from rest_framework import status
from utils.exceptions import CareBridgeException


def custom_exception_handler(exc, context):
    response = exception_handler(exc, context)

    if response is None:
        if isinstance(exc, CareBridgeException):
            return Response(
                {"detail": exc.detail, "code": exc.code},
                status=status.HTTP_400_BAD_REQUEST
            )
        return Response(
            {"detail": str(exc), "code": "error"},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

    if isinstance(exc, CareBridgeException):
        response.data["code"] = exc.code

    return response
