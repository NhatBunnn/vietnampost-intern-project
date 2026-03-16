package com.shiptrack.config;

import java.util.Base64;

import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
import org.springframework.security.oauth2.jwt.NimbusJwtEncoder;

import com.nimbusds.jose.jwk.source.ImmutableSecret;
import com.shiptrack.code.ErrorCode;
import com.shiptrack.exception.ApiException;
import com.shiptrack.security.JwtConstants;

@Configuration
public class SecurityBeanConfig {

    @Value("${jwt.secret}")
    private String secretKeyBase64;

    @Bean
    public SecretKey jwtSecretKey() {
        byte[] keyBytes = Base64.getDecoder().decode(secretKeyBase64);
        return new SecretKeySpec(keyBytes, JwtConstants.JWT_ALGORITHM.getName());
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public JwtEncoder jwtEncoder() {
        return new NimbusJwtEncoder(new ImmutableSecret<>(jwtSecretKey()));
    }

    @Bean
    public JwtDecoder jwtDecoder() {
        NimbusJwtDecoder jwtDecoder = NimbusJwtDecoder.withSecretKey(jwtSecretKey())
                .macAlgorithm(JwtConstants.JWT_ALGORITHM).build();
        return token -> {
            try {
                Jwt jwt = jwtDecoder.decode(token);
                // kiểm tra loại token
                String type = jwt.getClaimAsString("type");
                if (!"access".equals(type)) {
                    throw new ApiException(ErrorCode.INVALID_TOKEN_TYPE);
                }

                return jwt;
            } catch (Exception e) {
                System.out.println("JWT error: " + e.getMessage());
                throw e;
            }
        };
    }

}
