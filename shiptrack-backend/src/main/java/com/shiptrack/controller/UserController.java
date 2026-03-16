package com.shiptrack.controller;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.shiptrack.dto.common.PageResDto;
import com.shiptrack.dto.common.SuccessResDto;
import com.shiptrack.dto.response.UserResDto;
import com.shiptrack.entity.enums.ShipmentStatusEnum;
import com.shiptrack.service.UserSvc;
import com.shiptrack.util.PageableUtil;

import lombok.AllArgsConstructor;

@RestController
@RequestMapping("api/v1/users")
@AllArgsConstructor
public class UserController {
    private final UserSvc userSvc;

    @GetMapping("/me")
    public ResponseEntity<SuccessResDto<UserResDto>> getCurrentUser() {

        UserResDto userResDto = this.userSvc.findCurrentUser();

        return ResponseEntity.ok(
                SuccessResDto.<UserResDto>builder()
                        .statusCode(200)
                        .message("Current user")
                        .data(userResDto)
                        .build());
    }

    @GetMapping
    public ResponseEntity<?> getAll(
            @RequestParam(defaultValue = "") String keyword,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "id,asc") String[] sort) {

        Pageable pageable = PageableUtil.createPageable(page, size, sort);

        Page<UserResDto> result = this.userSvc.findAllUsers(keyword, pageable);

        return ResponseEntity.ok(
                SuccessResDto.builder()
                        .statusCode(200)
                        .message("All users")
                        .data(result.getContent())
                        .pagination(new PageResDto(result))
                        .build());
    }
}
