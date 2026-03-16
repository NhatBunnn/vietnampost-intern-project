package com.shiptrack.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import com.shiptrack.dto.request.ShipmentReqDto;
import com.shiptrack.dto.request.ShipmentStatusReqDto;
import com.shiptrack.dto.request.ShipmentUpdateReqDto;
import com.shiptrack.dto.response.ShipmentResDto;
import com.shiptrack.entity.enums.ShipmentStatusEnum;

public interface ShipmentSvc {
    ShipmentResDto create(ShipmentReqDto shipmentReqDto);

    ShipmentResDto update(Long id, ShipmentUpdateReqDto request);

    ShipmentResDto updateStatus(Long id, ShipmentStatusReqDto request);

    ShipmentResDto getByTrackingCode(String trackingCode);

    Page<ShipmentResDto> getAll(String keyword, ShipmentStatusEnum status, Pageable pageable);

    void deleteById(Long id);

    ShipmentResDto getById(Long id);

    Page<ShipmentResDto> getRecent(Pageable pageable);
}
