package com.shiptrack.dto.response;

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
public class ShipmentResDto {
    private Long id;

    private String trackingCode;

    private String fromLocation;

    private String toLocation;

    private BigDecimal weight;

    private BigDecimal totalPrice;

    private ShipmentStatusEnum status;

    private LocalDate estimatedDelivery;

    private String productLink;

    private String platform;

    private String note;

    private CustomerResDto customer;
}
