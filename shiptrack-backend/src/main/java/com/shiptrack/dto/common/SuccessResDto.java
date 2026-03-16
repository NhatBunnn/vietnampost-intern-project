package com.shiptrack.dto.common;

import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonInclude;

import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@JsonInclude(JsonInclude.Include.NON_NULL)
@Getter
@Setter
@Builder
public class SuccessResDto<T> {
    private LocalDateTime timestamp;
    private int statusCode;
    private String message;
    private T data;
    private PageResDto pagination;
}
