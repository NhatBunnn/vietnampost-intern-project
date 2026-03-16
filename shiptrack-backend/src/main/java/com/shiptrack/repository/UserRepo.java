package com.shiptrack.repository;

import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.shiptrack.entity.User;

public interface UserRepo extends JpaRepository<User, Long> {
    boolean existsByUsername(String username);

    boolean existsByEmail(String email);

    Optional<User> findById(Long userId);

    Optional<User> findByEmail(String email);

    Optional<User> findByUsername(String username);

    @Query("""
            SELECT u FROM User u
            WHERE u.username LIKE %:keyword%
            OR u.email LIKE %:keyword%
            """)
    Page<User> findAll(@Param("keyword") String keyword, Pageable pageable);
}
