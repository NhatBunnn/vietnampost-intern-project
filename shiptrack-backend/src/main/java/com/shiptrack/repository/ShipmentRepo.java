package com.shiptrack.repository;

import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.shiptrack.dto.response.DashboardResDto;
import com.shiptrack.entity.Shipment;
import com.shiptrack.entity.enums.ShipmentStatusEnum;

public interface ShipmentRepo extends JpaRepository<Shipment, Long> {
    Optional<Shipment> findByTrackingCode(String trackingCode);

    @Query("""
                SELECT s
                FROM Shipment s
                WHERE (
                    :keyword IS NULL OR :keyword = ''
                    OR s.trackingCode LIKE CONCAT('%', :keyword, '%')
                    OR s.customer.fullName LIKE CONCAT('%', :keyword, '%')
                )
                AND (:status IS NULL OR s.status = :status)
            """)
    Page<Shipment> findAll(
            @Param("keyword") String keyword,
            @Param("status") ShipmentStatusEnum status,
            Pageable pageable);

    @Query("""
                SELECT new com.shiptrack.dto.response.DashboardResDto(
                    COUNT(s),
                    SUM(CASE WHEN s.status = 'SHIPPING' THEN 1L ELSE 0L END),
                    SUM(CASE WHEN s.status = 'DELIVERED' THEN 1L ELSE 0L END),
                    SUM(CASE WHEN s.status = 'PENDING' THEN 1L ELSE 0L END)
                )
                FROM Shipment s
            """)
    DashboardResDto getDashboardOverview();

    @Query("""
                SELECT s
                FROM Shipment s
                ORDER BY s.createdAt DESC
            """)
    Page<Shipment> findRecent(Pageable pageable);

}
