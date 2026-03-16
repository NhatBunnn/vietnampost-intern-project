package com.shiptrack.service;

import java.util.List;

import com.shiptrack.dto.response.ShipmentTrackingResDto;
import com.shiptrack.entity.Shipment;

public interface ShipmentTrackingSvc {

    void create(Shipment shipment, String location);

    List<ShipmentTrackingResDto> findAllByShipmentTrackingCode(String trackingCode);
}
