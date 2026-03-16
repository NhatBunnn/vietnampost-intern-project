package com.shiptrack.dto.response;

import java.time.Instant;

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
public class ShipmentTrackingResDto {
    private Long id;

    private Long shipmentId;

    private ShipmentStatusEnum status;

    private String location;

    private String note;

    private Instant updatedTime;
}
