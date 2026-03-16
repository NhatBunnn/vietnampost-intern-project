package com.shiptrack.security;

import org.springframework.security.oauth2.jose.jws.MacAlgorithm;

public final class JwtConstants {

    private JwtConstants() {
    }

    public static final MacAlgorithm JWT_ALGORITHM = MacAlgorithm.HS512;
}