package com.shiptrack.dto.response;

import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class DashboardResDto {
    private Long totalOrders;
    private Long shippingOrders;
    private Long deliveredOrders;
    private Long pendingOrders;

}
