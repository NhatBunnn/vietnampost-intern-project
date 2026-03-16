package com.shiptrack.exception;

import com.shiptrack.code.ErrorCode;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ApiException extends RuntimeException {
    private final int statusCode;
    private final String errorCode;
    private final String message;

    public ApiException(ErrorCode errorCode) {
        this.statusCode = errorCode.getCode();
        this.errorCode = errorCode.getErrorCode();
        this.message = errorCode.getMessage();
    }
}