import logging

from django.core.exceptions import PermissionDenied, ValidationError as DjangoValidationError
from django.http import Http404
from rest_framework import status
from rest_framework.exceptions import APIException
from rest_framework.response import Response
from rest_framework.views import exception_handler

logger = logging.getLogger(__name__)


def custom_exception_handler(exc, context):

    # Let DRF handle its built-in exceptions first (validation, auth, throttle, etc.)
    response = exception_handler(exc, context)

    if response is not None:
        # DRF handled this exception — reformat the response body
        return _format_drf_error(response, exc)

    # ---------- Exceptions DRF did NOT handle (500-level) ----------

    # Django's Http404 (not caught by DRF when raised outside views)
    if isinstance(exc, Http404):
        return _build_error_response(
            code="NOT_FOUND",
            message=str(exc) or "The requested resource was not found.",
            status_code=status.HTTP_404_NOT_FOUND,
        )

    # Django's PermissionDenied
    if isinstance(exc, PermissionDenied):
        return _build_error_response(
            code="PERMISSION_DENIED",
            message=str(exc) or "You do not have permission to perform this action.",
            status_code=status.HTTP_403_FORBIDDEN,
        )

    # Django model validation errors
    if isinstance(exc, DjangoValidationError):
        return _build_error_response(
            code="VALIDATION_ERROR",
            message="Invalid data provided.",
            status_code=status.HTTP_400_BAD_REQUEST,
            details=exc.message_dict if hasattr(exc, 'message_dict') else {"detail": exc.messages},
        )

    # ---------- Truly unexpected errors (database errors, attribute errors, etc.) ----------
    logger.exception(
        "Unhandled exception in %s %s: %s",
        context.get("request", {}).method if context.get("request") else "UNKNOWN",
        context.get("request", {}).get_full_path() if context.get("request") else "UNKNOWN",
        str(exc),
    )

    return _build_error_response(
        code="INTERNAL_SERVER_ERROR",
        message="An unexpected error occurred. Please try again later.",
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
    )


def _format_drf_error(response, exc):
    """Reformats a DRF-handled exception response into our standard envelope."""
    error_code = _get_error_code(response.status_code)
    details = None
    message = "An error occurred."

    data = response.data

    if isinstance(data, dict):
        # Single error message
        if "detail" in data:
            message = str(data["detail"])
        else:
            # Validation errors: field -> [messages]
            message = "Validation failed."
            details = data
    elif isinstance(data, list):
        # Non-field errors returned as a list
        message = " ".join(str(item) for item in data)
    else:
        message = str(data)

    response.data = {
        "success": False,
        "error": {
            "code": error_code,
            "message": message,
        },
    }
    if details:
        response.data["error"]["details"] = details

    return response


def _build_error_response(code, message, status_code, details=None):
    """Constructs a fresh DRF Response with our standard error envelope."""
    payload = {
        "success": False,
        "error": {
            "code": code,
            "message": message,
        },
    }
    if details:
        payload["error"]["details"] = details

    return Response(payload, status=status_code)


def _get_error_code(status_code):
    """Maps HTTP status codes to human-readable error code strings."""
    mapping = {
        400: "BAD_REQUEST",
        401: "UNAUTHORIZED",
        403: "FORBIDDEN",
        404: "NOT_FOUND",
        405: "METHOD_NOT_ALLOWED",
        406: "NOT_ACCEPTABLE",
        409: "CONFLICT",
        415: "UNSUPPORTED_MEDIA_TYPE",
        429: "THROTTLED",
        500: "INTERNAL_SERVER_ERROR",
    }
    return mapping.get(status_code, f"HTTP_{status_code}")
