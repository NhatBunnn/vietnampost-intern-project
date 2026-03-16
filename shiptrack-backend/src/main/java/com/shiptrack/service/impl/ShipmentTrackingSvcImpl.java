package com.shiptrack.service.impl;

import java.time.Instant;
import java.util.List;

import org.springframework.stereotype.Service;

import com.shiptrack.dto.response.ShipmentTrackingResDto;
import com.shiptrack.entity.Shipment;
import com.shiptrack.entity.ShipmentTracking;
import com.shiptrack.mapper.ShipmentTrackingMapper;
import com.shiptrack.repository.ShipmentTrackingRepo;
import com.shiptrack.service.ShipmentTrackingSvc;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class ShipmentTrackingSvcImpl implements ShipmentTrackingSvc {
    // Mapper
    private ShipmentTrackingMapper shipmentTrackingMapper;

    // Repository
    private ShipmentTrackingRepo shipmentTrackingRepo;

    @Override
    public void create(Shipment shipment, String location) {

        ShipmentTracking shipmentTracking = ShipmentTracking.builder()
                .shipment(shipment)
                .status(shipment.getStatus())
                .location(location)
                .note(shipment.getNote())
                .updatedTime(Instant.now())
                .build();

        shipmentTrackingRepo.save(shipmentTracking);

        return;
    }

    @Override
    public List<ShipmentTrackingResDto> findAllByShipmentTrackingCode(String trackingCode) {

        List<ShipmentTracking> shipmentTrackingList = shipmentTrackingRepo
                .findAllByShipmentTrackingCode(trackingCode);

        return shipmentTrackingMapper.toDtoList(shipmentTrackingList);
    }

}
