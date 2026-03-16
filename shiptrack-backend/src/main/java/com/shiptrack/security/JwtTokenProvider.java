package com.shiptrack.security;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.stereotype.Service;

import com.shiptrack.entity.RefreshToken;
import com.shiptrack.entity.User;
import com.shiptrack.repository.RefreshTokenRepo;

import lombok.AllArgsConstructor;

@AllArgsConstructor
@Service
public class JwtTokenProvider {
    private JwtEncoder jwtEncoder;
    private JwtUtil jwtUtil;
    private RefreshTokenRepo refreshTokenRepo;

    public String generateAccessToken(User user) {
        Instant now = Instant.now();
        Instant expiry = now.plus(this.jwtUtil.getAccessTokenExpiration(), ChronoUnit.SECONDS);

        JwsHeader header = JwsHeader.with(JwtConstants.JWT_ALGORITHM).build();

        JwtClaimsSet payload = JwtClaimsSet.builder()
                .issuedAt(now)
                .expiresAt(expiry)
                .subject(user.getId() + "")
                .claim("roles", user.getRole())
                .claim("type", "access")
                .build();

        String token = this.jwtEncoder.encode(JwtEncoderParameters.from(header, payload)).getTokenValue();

        return token;
    }

    public String generateRefreshToken(User user) {
        Instant now = Instant.now();
        Instant expiry = now.plus(jwtUtil.getRefreshTokenExpiration(), ChronoUnit.SECONDS);

        JwsHeader header = JwsHeader.with(JwtConstants.JWT_ALGORITHM).build();

        JwtClaimsSet payload = JwtClaimsSet.builder()
                .issuedAt(now)
                .expiresAt(expiry)
                .subject(user.getId() + "")
                .claim("type", "refresh")
                .build();

        String token = this.jwtEncoder.encode(JwtEncoderParameters.from(header, payload)).getTokenValue();

        RefreshToken refreshToken = new RefreshToken();
        refreshToken.setUser(user);
        refreshToken.setRefreshToken(token);
        refreshToken.setCreatedAt(now);
        refreshToken.setExpiryDate(expiry);

        this.refreshTokenRepo.save(refreshToken);

        return token;
    }

}
