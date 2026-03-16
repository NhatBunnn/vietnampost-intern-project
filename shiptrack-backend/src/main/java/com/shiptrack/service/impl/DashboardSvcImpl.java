package com.shiptrack.service.impl;

import org.springframework.stereotype.Service;

import com.shiptrack.dto.response.DashboardResDto;
import com.shiptrack.repository.ShipmentRepo;
import com.shiptrack.service.DashboardSvc;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class DashboardSvcImpl implements DashboardSvc {
    // repository
    private final ShipmentRepo shipmentRepo;

    @Override
    public DashboardResDto getDashboardOverview() {

        DashboardResDto dashboardResDto = this.shipmentRepo.getDashboardOverview();

        return dashboardResDto;
    }
}
