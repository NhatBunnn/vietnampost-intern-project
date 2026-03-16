package com.shiptrack.dto.request;

import java.math.BigDecimal;
import java.time.LocalDate;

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
public class ShipmentUpdateReqDto {
    private Long id;

    private String fromLocation;

    private String toLocation;

    private String location;

    private BigDecimal weight;

    private BigDecimal totalPrice;

    private LocalDate estimatedDelivery;

    private String productLink;

    private String platform;

    private String note;

    private ShipmentStatusEnum status;

}
