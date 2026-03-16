package com.shiptrack.controller;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.shiptrack.dto.response.ShipmentResDto;
import com.shiptrack.dto.response.ShipmentTrackingResDto;
import com.shiptrack.service.ShipmentTrackingSvc;

import lombok.AllArgsConstructor;

import com.shiptrack.dto.common.SuccessResDto;

@RestController
@RequestMapping("/shipment-trackings")
@AllArgsConstructor
public class ShipmentTrackingController {
        private final ShipmentTrackingSvc shipmentTrackingSvc;

        @GetMapping("/{trackingCode}")
        public ResponseEntity<SuccessResDto<List<ShipmentTrackingResDto>>> findAllByShipmentTrackingCode(
                        @PathVariable String trackingCode) {

                List<ShipmentTrackingResDto> shipmentTrackings = this.shipmentTrackingSvc
                                .findAllByShipmentTrackingCode(trackingCode);

                return ResponseEntity.ok(
                                SuccessResDto.<List<ShipmentTrackingResDto>>builder()
                                                .statusCode(200)
                                                .message("Found successfully")
                                                .data(shipmentTrackings)
                                                .build());
        }

}
