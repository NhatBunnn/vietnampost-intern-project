package com.shiptrack.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.shiptrack.entity.RefreshToken;
import com.shiptrack.entity.User;

public interface RefreshTokenRepo extends JpaRepository<RefreshToken, Long> {
    RefreshToken save(RefreshToken refreshToken);

    RefreshToken findByRefreshTokenAndUser(String refreshToken, User user);

    void delete(RefreshToken refreshToken);
}
