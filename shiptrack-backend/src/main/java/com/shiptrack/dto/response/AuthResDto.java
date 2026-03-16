package com.shiptrack.dto.response;

import org.springframework.http.ResponseCookie;

import com.fasterxml.jackson.annotation.JsonIgnore;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder

public class AuthResDto {
    // @JsonIgnore
    private String refreshToken;

    private String accessToken;

    @JsonIgnore
    private ResponseCookie responseCookie;
}
