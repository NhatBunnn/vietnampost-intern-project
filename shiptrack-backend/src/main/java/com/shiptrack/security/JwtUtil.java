package com.shiptrack.security;

import javax.crypto.SecretKey;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
import org.springframework.stereotype.Component;

import com.shiptrack.code.ErrorCode;
import com.shiptrack.exception.ApiException;

@Component
public class JwtUtil {

    private final JwtDecoder jwtDecoder;
    private final SecretKey secretKey;

    @Value("${jwt.access-token-validity}")
    private long accessTokenExpiration;

    @Value("${jwt.refresh-token-validity}")
    private long refreshTokenExpiration;

    public JwtUtil(JwtDecoder jwtDecoder, SecretKey secretKey) {
        this.jwtDecoder = jwtDecoder;
        this.secretKey = secretKey;
    }

    public SecretKey getSecretKey() {
        return secretKey;
    }

    public long getAccessTokenExpiration() {
        return accessTokenExpiration;
    }

    public long getRefreshTokenExpiration() {
        return refreshTokenExpiration;
    }

    // decode REFRESH TOKEN
    public Jwt decodeRefreshToken(String refreshToken) {
        NimbusJwtDecoder decoder = NimbusJwtDecoder
                .withSecretKey(secretKey)
                .macAlgorithm(JwtConstants.JWT_ALGORITHM)
                .build();

        Jwt jwt = decoder.decode(refreshToken);

        String type = jwt.getClaimAsString("type");
        if (!"refresh".equals(type)) {
            throw new ApiException(ErrorCode.INVALID_TOKEN_TYPE);
        }

        return jwt;
    }
}
