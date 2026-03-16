package com.shiptrack.dto.request;

import java.math.BigDecimal;
import java.time.LocalDate;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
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
public class ShipmentReqDto {
    @NotBlank(message = "tracking code không được để trống")
    @Size(max = 50, message = "tracking code không được quá 50 ký tự")
    private String trackingCode;

    @NotBlank(message = "from location không được để trống")
    @Size(max = 255, message = "from location không được quá 255 ký tự")
    private String fromLocation;

    @NotBlank(message = "to location không được để trống")
    @Size(max = 255, message = "to location không được quá 255 ký tự")
    private String toLocation;

    @NotNull(message = "weight không được để trống")
    @DecimalMin(value = "0.01", message = "weight phải lớn hơn 0")
    @Digits(integer = 10, fraction = 2, message = "weight không hợp lệ")
    private BigDecimal weight;

    @NotNull(message = "total price không được để trống")
    @DecimalMin(value = "0", inclusive = false, message = "total price phải > 0")
    @Digits(integer = 12, fraction = 2, message = "total price không hợp lệ")
    private BigDecimal totalPrice;

    @Future(message = "estimated delivery phải là ngày trong tương lai")
    private LocalDate estimatedDelivery;

    @Size(max = 500, message = "product link không được quá 500 ký tự")
    private String productLink;

    @Size(max = 100, message = "platform không được quá 100 ký tự")
    private String platform;

    @Size(max = 1000, message = "note không được quá 1000 ký tự")
    private String note;

    @NotNull(message = "customer id không được để trống")
    private Long customerId;
}
