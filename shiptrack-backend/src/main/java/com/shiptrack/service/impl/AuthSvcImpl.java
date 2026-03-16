package com.shiptrack.service.impl;

import com.shiptrack.entity.RefreshToken;
import com.shiptrack.code.ErrorCode;
import com.shiptrack.dto.request.UserReqDto;
import com.shiptrack.dto.response.AuthResDto;
import com.shiptrack.entity.User;
import com.shiptrack.entity.enums.RoleEnum;
import com.shiptrack.exception.ApiException;
import com.shiptrack.repository.RefreshTokenRepo;
import com.shiptrack.repository.UserRepo;
import com.shiptrack.security.CustomUserDetails;
import com.shiptrack.security.JwtTokenProvider;
import com.shiptrack.security.JwtUtil;
import com.shiptrack.service.AuthSvc;

import lombok.AllArgsConstructor;

import org.springframework.security.config.annotation.authentication.builders.AuthenticationManagerBuilder;
import org.springframework.security.core.Authentication;

import java.time.Instant;
import org.springframework.http.ResponseCookie;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class AuthSvcImpl implements AuthSvc {
    // Repository
    private final UserRepo userRepo;
    private final RefreshTokenRepo refreshTokenRepo;

    // Security
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManagerBuilder authenticationManagerBuilder;

    // Util
    private final JwtTokenProvider jwtTokenProvider;
    private final JwtUtil jwtUtil;

    public boolean register(UserReqDto userReqDto) {

        // Check username or email exists
        boolean isUsernameExit = this.userRepo.existsByUsername(userReqDto.getUsername());
        boolean isEmailExit = this.userRepo.existsByEmail(userReqDto.getEmail());

        if (isUsernameExit || isEmailExit) {
            throw new ApiException(ErrorCode.USER_OR_EMAIL_ALREADY_EXISTS);
        }

        // Hash password
        String hashPassword = this.passwordEncoder.encode(userReqDto.getPassword());
        userReqDto.setPassword(hashPassword);

        // Create new user
        User user = User.builder()
                .username(userReqDto.getUsername())
                .email(userReqDto.getEmail())
                .password(userReqDto.getPassword())
                .fullName(userReqDto.getFullName())
                .role(RoleEnum.STAFF)
                .build();

        this.userRepo.save(user);

        return true;
    }

    @Override
    public AuthResDto Login(UserReqDto user) {
        try {
            UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(user.getUsername(),
                    user.getPassword());

            Authentication authentication = authenticationManagerBuilder.getObject()
                    .authenticate(authToken);

            SecurityContextHolder.getContext().setAuthentication(authentication);

            CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
            User currentUser = userDetails.getUser();

            String accessToken = jwtTokenProvider.generateAccessToken(currentUser);
            String refreshToken = jwtTokenProvider.generateRefreshToken(currentUser);

            ResponseCookie responseCookie = ResponseCookie
                    .from("refresh_token", refreshToken)
                    .httpOnly(true)
                    .secure(true)
                    .path("/")
                    .maxAge(jwtUtil.getRefreshTokenExpiration())
                    .sameSite("None")
                    .build();

            return AuthResDto.builder()
                    .accessToken(accessToken)
                    .refreshToken(refreshToken)
                    .responseCookie(responseCookie)
                    .build();

        } catch (Exception e) {
            throw new ApiException(ErrorCode.AUTH_INVALID);
        }
    }

    @Override
    public AuthResDto RefreshAccessToken(String refreshToken) {
        if (refreshToken == null || refreshToken.equals(""))
            throw new ApiException(ErrorCode.AUTH_SESSION_INVALID);

        Jwt decodedJwt = this.jwtUtil.decodeRefreshToken(refreshToken);
        Long userId = Long.parseLong(decodedJwt.getSubject());

        User currentUser = this.userRepo.findById(userId)
                .orElseThrow(() -> new ApiException(ErrorCode.NOT_FOUND));

        RefreshToken currentRefreshToken = this.refreshTokenRepo.findByRefreshTokenAndUser(refreshToken,
                currentUser);

        if (currentUser == null || currentRefreshToken == null ||
                currentRefreshToken.isRevoked() == true
                || Instant.now().isAfter(currentRefreshToken.getExpiryDate()))
            throw new ApiException(ErrorCode.AUTH_SESSION_EXPIRED);

        currentRefreshToken.setRevoked(true);
        this.refreshTokenRepo.save(currentRefreshToken);

        String accessToken = this.jwtTokenProvider.generateAccessToken(currentUser);
        String newRefreshToken = this.jwtTokenProvider.generateRefreshToken(currentUser);

        ResponseCookie responseCookie = ResponseCookie
                .from("refresh_token", newRefreshToken)
                .httpOnly(true)
                .secure(true)
                .path("/")
                .maxAge(jwtUtil.getRefreshTokenExpiration())
                .sameSite("None")
                .build();

        return AuthResDto.builder()
                .accessToken(accessToken)
                .refreshToken(newRefreshToken)
                .responseCookie(responseCookie)
                .build();
    }

    @Override
    public void Logout(String refreshToken) {
        if (refreshToken == null || refreshToken.equals(""))
            throw new ApiException(ErrorCode.AUTH_SESSION_INVALID);

        Jwt decodedJwt = this.jwtUtil.decodeRefreshToken(refreshToken);
        Long userId = Long.parseLong(decodedJwt.getSubject());

        User currentUser = this.userRepo.findById(userId)
                .orElseThrow(() -> new ApiException(ErrorCode.NOT_FOUND));

        RefreshToken currentRefreshToken = this.refreshTokenRepo.findByRefreshTokenAndUser(refreshToken,
                currentUser);

        if (currentUser == null || currentRefreshToken == null ||
                currentRefreshToken.isRevoked() == true
                || Instant.now().isAfter(currentRefreshToken.getExpiryDate()))
            throw new ApiException(ErrorCode.AUTH_SESSION_EXPIRED);

        currentRefreshToken.setRevoked(true);
        this.refreshTokenRepo.save(currentRefreshToken);
    }
}
