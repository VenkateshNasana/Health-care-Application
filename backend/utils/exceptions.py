class CareBridgeException(Exception):
    default_detail = "A server error occurred."
    default_code = "error"

    def __init__(self, detail=None, code=None):
        if detail is None:
            detail = self.default_detail
        if code is None:
            code = self.default_code
        self.detail = detail
        self.code = code
        super().__init__(detail)


class ValidationError(CareBridgeException):
    default_detail = "Invalid input."
    default_code = "invalid"


class NotFoundError(CareBridgeException):
    default_detail = "Resource not found."
    default_code = "not_found"


class PermissionError(CareBridgeException):
    default_detail = "Permission denied."
    default_code = "permission_denied"


class ConflictError(CareBridgeException):
    default_detail = "Resource conflict."
    default_code = "conflict"
