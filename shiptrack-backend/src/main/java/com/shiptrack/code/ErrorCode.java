package com.shiptrack.code;

import lombok.AllArgsConstructor;
import lombok.Getter;

@AllArgsConstructor
@Getter
public enum ErrorCode {
    // Common
    ID_NOT_FOUND(404, "ID_NOT_FOUND", "not found with id"),
    NOT_FOUND(404, "NOT_FOUND", "not found"),
    ALREADY_EXISTS(409, "ALREADY_EXISTS", "already exists"),
    FORBIDDEN(403, "FORBIDDEN", "access denied"),
    BAD_REQUEST(400, "BAD_REQUEST", "invalid request data"),
    INVALID_REQUEST(400, "INVALID_REQUEST", "Invalid request parameters"),
    INTERNAL_SERVER_ERROR(500, "INTERNAL_SERVER_ERROR", "internal server error"),

    // User
    USER_NOT_FOUND(404, "USER_NOT_FOUND", "User not found"),
    USER_NOT_VERIFIED(403, "AUTH_NOT_VERIFIED", "Account not verified"),

    // Auth
    AUTH_INVALID(401, "AUTH_INVALID", "Invalid authentication"),
    AUTH_EXPIRED(401, "AUTH_EXPIRED", "Authentication expired"),
    AUTH_SESSION_INVALID(401, "AUTH_SESSION_INVALID", "Invalid session"),
    AUTH_SESSION_EXPIRED(401, "AUTH_SESSION_EXPIRED", "Session expired"),

    USER_OR_EMAIL_ALREADY_EXISTS(409, "USER_OR_EMAIL_ALREADY_EXISTS", "User or email already exists"),

    // Shipment
    SHIPMENT_NOT_FOUND(404, "SHIPMENT_NOT_FOUND", "Shipment not found"),
    SHIPMENT_ALREADY_EXISTS(409, "SHIPMENT_ALREADY_EXISTS", "Shipment already exists"),

    // Token
    INVALID_TOKEN_TYPE(401, "INVALID_TOKEN_TYPE", "Invalid token type"),

    // Customer
    CUSTOMER_NOT_FOUND(404, "CUSTOMER_NOT_FOUND", "Customer not found"),
    CUSTOMER_ALREADY_EXISTS(409, "CUSTOMER_ALREADY_EXISTS", "Customer already exists");

    private final int code;
    private final String errorCode;
    private final String message;
}
