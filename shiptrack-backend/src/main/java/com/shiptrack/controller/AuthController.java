package com.shiptrack.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.shiptrack.dto.common.SuccessResDto;
import com.shiptrack.dto.request.UserReqDto;
import com.shiptrack.dto.response.AuthResDto;
import com.shiptrack.service.AuthSvc;

import jakarta.validation.Valid;
import lombok.AllArgsConstructor;

@RestController
@RequestMapping("/api/v1/auth")
@AllArgsConstructor
public class AuthController {
        private AuthSvc authSvc;

        @PostMapping("/register")
        public ResponseEntity<SuccessResDto<Boolean>> register(@Valid @RequestBody UserReqDto userReqDto) {

                this.authSvc.register(userReqDto);

                return ResponseEntity.status(201).body(
                                SuccessResDto.<Boolean>builder()
                                                .statusCode(201)
                                                .message("Registered successfully")
                                                .data(null)
                                                .build());
        }

        @PostMapping("/login")
        public ResponseEntity<?> login(@Valid @RequestBody UserReqDto userReqDto) {

                AuthResDto result = this.authSvc.Login(userReqDto);

                return ResponseEntity.ok()
                                .header("Set-Cookie", result.getResponseCookie().toString())
                                .body(SuccessResDto.<AuthResDto>builder()
                                                .statusCode(200)
                                                .message("Logged in successfully")
                                                .data(result)
                                                .build());
        }

        @GetMapping("/refresh-token")
        public ResponseEntity<?> refreshAccessToken(@CookieValue(name = "refresh_token") String refreshToken) {

                AuthResDto result = this.authSvc.RefreshAccessToken(refreshToken);

                return ResponseEntity.ok()
                                .header("Set-Cookie", result.getResponseCookie().toString())
                                .body(SuccessResDto.<AuthResDto>builder()
                                                .statusCode(200)
                                                .message("Refreshed access token successfully")
                                                .data(result)
                                                .build());
        }

        @GetMapping("/logout")
        public ResponseEntity<SuccessResDto<Boolean>> logout(@CookieValue(name = "refresh_token") String refreshToken) {

                this.authSvc.Logout(refreshToken);

                return ResponseEntity.ok(
                                SuccessResDto.<Boolean>builder()
                                                .statusCode(200)
                                                .message("Logged out successfully")
                                                .data(null)
                                                .build());
        }
}
