package com.shiptrack.dto.request;

import com.shiptrack.entity.enums.ShipmentStatusEnum;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ShipmentStatusReqDto {
    private Long id;

    private ShipmentStatusEnum status;

    private String currentLocation;
}
