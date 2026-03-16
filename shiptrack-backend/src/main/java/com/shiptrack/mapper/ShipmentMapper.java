package com.shiptrack.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.Mappings;
import org.mapstruct.Mapping;

import com.shiptrack.dto.request.ShipmentReqDto;
import com.shiptrack.dto.response.ShipmentResDto;
import com.shiptrack.entity.Shipment;

@Mapper(componentModel = "spring")
public interface ShipmentMapper {

    @Mappings({
            @Mapping(target = "customer", ignore = true)
    })
    Shipment toEntity(ShipmentReqDto dto);

    ShipmentResDto toDto(Shipment entity);
}
