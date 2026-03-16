package com.shiptrack.repository;

import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.shiptrack.entity.Customer;

public interface CustomerRepo extends JpaRepository<Customer, Long> {

        @Query("""
                            SELECT c
                            FROM Customer c
                            WHERE (:keyword IS NULL OR :keyword = ''
                                OR LOWER(c.phone) LIKE LOWER(CONCAT('%', :keyword, '%'))
                                OR LOWER(c.email) LIKE LOWER(CONCAT('%', :keyword, '%')))
                        """)

        Page<Customer> findAll(
                        @Param("keyword") String keyword,
                        Pageable pageable);

        Optional<Customer> findById(Long id);
}
