package com.shiptrack.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class UserReqDto {
    private Long id;

    @NotBlank(message = "username không được để trống")
    @Size(min = 4, max = 50, message = "username phải từ 4-50 ký tự")
    private String username;

    @NotBlank(message = "password không được để trống")
    @Size(min = 6, message = "password phải có tối thiểu 6 ký tự")
    private String password;

    private String fullName;

    private String email;

}
