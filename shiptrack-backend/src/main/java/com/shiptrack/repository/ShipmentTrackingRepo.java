package com.shiptrack.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.shiptrack.entity.ShipmentTracking;

public interface ShipmentTrackingRepo extends JpaRepository<ShipmentTracking, Long> {

    @Query("""
            SELECT s FROM ShipmentTracking s
            WHERE s.shipment.trackingCode = :trackingCode
            ORDER BY s.updatedTime DESC
            """)
    List<ShipmentTracking> findAllByShipmentTrackingCode(@Param("trackingCode") String trackingCode);

}
