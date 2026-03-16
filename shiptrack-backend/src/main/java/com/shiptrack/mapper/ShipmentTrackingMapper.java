package com.shiptrack.mapper;

import java.util.List;

import org.mapstruct.Mapper;

import com.shiptrack.dto.response.ShipmentTrackingResDto;
import com.shiptrack.entity.ShipmentTracking;

@Mapper(componentModel = "spring")
public interface ShipmentTrackingMapper {

    ShipmentTrackingResDto toDto(ShipmentTracking entity);

    List<ShipmentTrackingResDto> toDtoList(List<ShipmentTracking> entities);
}
