package com.shiptrack.dto.response;

import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class CustomerResDto {
    private Long id;

    private String fullName;

    private String phone;

    private String email;

    private String address;

    private String createdAt;

}
