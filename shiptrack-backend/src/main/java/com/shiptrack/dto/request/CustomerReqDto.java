package com.shiptrack.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class CustomerReqDto {

    @NotBlank(message = "full name không được để trống")
    @Size(max = 255, message = "full name không được quá 255 ký tự")
    private String fullName;

    @NotBlank(message = "phone không được để trống")
    @Pattern(regexp = "^(0|\\+84)[0-9]{9}$", message = "số điện thoại không hợp lệ")
    private String phone;

    @NotBlank(message = "email không được để trống")
    @Email(message = "email không hợp lệ")
    private String email;

    @NotBlank(message = "address không được để trống")
    @Size(max = 500, message = "address không được quá 500 ký tự")
    private String address;
}
