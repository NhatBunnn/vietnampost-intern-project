package com.shiptrack.service;

import com.shiptrack.dto.request.UserReqDto;
import com.shiptrack.dto.response.AuthResDto;

public interface AuthSvc {
    boolean register(UserReqDto userReqDto);

    AuthResDto Login(UserReqDto user);

    AuthResDto RefreshAccessToken(String refreshToken);

    void Logout(String refreshToken);
}
