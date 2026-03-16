package com.shiptrack.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.shiptrack.dto.common.SuccessResDto;
import com.shiptrack.dto.response.DashboardResDto;
import com.shiptrack.service.DashboardSvc;

import lombok.AllArgsConstructor;

@RestController
@RequestMapping("/api/v1/dashboard")
@AllArgsConstructor
public class DashboardController {
    // service
    private final DashboardSvc dashboardSvc;

    @GetMapping
    public ResponseEntity<SuccessResDto<DashboardResDto>> getDashboardOverview() {

        DashboardResDto result = this.dashboardSvc.getDashboardOverview();

        return ResponseEntity.ok(
                SuccessResDto.<DashboardResDto>builder()
                        .statusCode(200)
                        .message("ok")
                        .data(result)
                        .build());
    }
}
