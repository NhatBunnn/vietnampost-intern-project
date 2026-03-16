package com.shiptrack.service.impl;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.shiptrack.code.ErrorCode;
import com.shiptrack.dto.request.ShipmentReqDto;
import com.shiptrack.dto.request.ShipmentStatusReqDto;
import com.shiptrack.dto.request.ShipmentUpdateReqDto;
import com.shiptrack.dto.response.ShipmentResDto;
import com.shiptrack.entity.Customer;
import com.shiptrack.entity.Shipment;
import com.shiptrack.entity.enums.ShipmentStatusEnum;
import com.shiptrack.exception.ApiException;
import com.shiptrack.mapper.ShipmentMapper;
import com.shiptrack.repository.CustomerRepo;
import com.shiptrack.repository.ShipmentRepo;
import com.shiptrack.service.ShipmentSvc;
import com.shiptrack.service.ShipmentTrackingSvc;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class ShipmentSvcImpl implements ShipmentSvc {
    // Repository
    private final ShipmentRepo shipmentRepo;
    private final CustomerRepo customerRepo;

    // Service
    private final ShipmentTrackingSvc shipmentTrackingSvc;

    // Mapper
    private final ShipmentMapper shipmentMapper;

    @Override
    public ShipmentResDto create(ShipmentReqDto shipmentReqDto) {

        Shipment shipment = shipmentMapper.toEntity(shipmentReqDto);

        shipment.setStatus(ShipmentStatusEnum.PENDING);

        Customer customer = this.customerRepo.findById(shipmentReqDto.getCustomerId())
                .orElseThrow(() -> new ApiException(ErrorCode.CUSTOMER_NOT_FOUND));

        shipment.setCustomer(customer);

        Shipment savedShipment = shipmentRepo.save(shipment);

        // Create shipment tracking
        this.shipmentTrackingSvc.create(savedShipment, savedShipment.getFromLocation());

        return shipmentMapper.toDto(savedShipment);
    }

    @Override
    public ShipmentResDto update(Long id, ShipmentUpdateReqDto request) {
        Shipment shipment = shipmentRepo.findById(id)
                .orElseThrow(() -> new ApiException(ErrorCode.SHIPMENT_NOT_FOUND));

        if (request.getFromLocation() != null) {
            shipment.setFromLocation(request.getFromLocation());
        }

        if (request.getToLocation() != null) {
            shipment.setToLocation(request.getToLocation());
        }

        if (request.getWeight() != null) {
            shipment.setWeight(request.getWeight());
        }

        if (request.getTotalPrice() != null) {
            shipment.setTotalPrice(request.getTotalPrice());
        }

        if (request.getEstimatedDelivery() != null) {
            shipment.setEstimatedDelivery(request.getEstimatedDelivery());
        }

        if (request.getProductLink() != null) {
            shipment.setProductLink(request.getProductLink());
        }

        if (request.getPlatform() != null) {
            shipment.setPlatform(request.getPlatform());
        }

        if (request.getNote() != null) {
            shipment.setNote(request.getNote());
        }

        if (request.getStatus() != null) {
            shipment.setStatus(request.getStatus());
        }

        Shipment updatedShipment = shipmentRepo.save(shipment);

        return shipmentMapper.toDto(updatedShipment);
    }

    @Override
    public ShipmentResDto updateStatus(Long id, ShipmentStatusReqDto shipmentStatusReqDto) {
        Shipment shipment = shipmentRepo.findById(id)
                .orElseThrow(() -> new ApiException(ErrorCode.SHIPMENT_NOT_FOUND));

        shipment.setStatus(shipmentStatusReqDto.getStatus());

        Shipment updatedShipment = shipmentRepo.save(shipment);

        // Create shipment tracking
        this.shipmentTrackingSvc.create(updatedShipment, shipmentStatusReqDto.getCurrentLocation());

        return shipmentMapper.toDto(updatedShipment);
    }

    @Override
    public ShipmentResDto getByTrackingCode(String trackingCode) {
        Shipment shipment = shipmentRepo.findByTrackingCode(trackingCode)
                .orElseThrow(() -> new ApiException(ErrorCode.SHIPMENT_NOT_FOUND));

        return shipmentMapper.toDto(shipment);
    }

    @Override
    public ShipmentResDto getById(Long id) {
        Shipment shipment = shipmentRepo.findById(id)
                .orElseThrow(() -> new ApiException(ErrorCode.SHIPMENT_NOT_FOUND));

        return shipmentMapper.toDto(shipment);
    }

    @Override
    public Page<ShipmentResDto> getAll(String keyword, ShipmentStatusEnum status, Pageable pageable) {
        Page<Shipment> shipments = shipmentRepo.findAll(keyword, status, pageable);

        return shipments.map(shipmentMapper::toDto);
    }

    @Override
    public void deleteById(Long id) {
        shipmentRepo.deleteById(id);
    }

    @Override
    public Page<ShipmentResDto> getRecent(Pageable pageable) {
        Page<Shipment> shipments = shipmentRepo.findRecent(pageable);
        return shipments.map(shipmentMapper::toDto);
    }
}
