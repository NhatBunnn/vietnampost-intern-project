package com.shiptrack.controller;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.shiptrack.dto.common.PageResDto;
import com.shiptrack.dto.common.SuccessResDto;
import com.shiptrack.dto.request.ShipmentReqDto;
import com.shiptrack.dto.request.ShipmentStatusReqDto;
import com.shiptrack.dto.request.ShipmentUpdateReqDto;
import com.shiptrack.dto.response.ShipmentResDto;
import com.shiptrack.dto.response.ShipmentTrackingResDto;
import com.shiptrack.entity.enums.ShipmentStatusEnum;
import com.shiptrack.service.ShipmentSvc;
import com.shiptrack.service.ShipmentTrackingSvc;
import com.shiptrack.util.PageableUtil;

import jakarta.validation.Valid;
import lombok.AllArgsConstructor;

@RestController
@RequestMapping("/api/v1/shipments")
@AllArgsConstructor
public class ShipmentController {
        private final ShipmentSvc shipmentSvc;
        private final ShipmentTrackingSvc shipmentTrackingSvc;

        @PostMapping
        @PreAuthorize("hasAnyRole('STAFF', 'ADMIN')")
        public ResponseEntity<SuccessResDto<ShipmentResDto>> create(
                        @Valid @RequestBody ShipmentReqDto shipmentReqDto) {

                ShipmentResDto result = this.shipmentSvc.create(shipmentReqDto);

                return ResponseEntity.status(201).body(
                                SuccessResDto.<ShipmentResDto>builder()
                                                .statusCode(201)
                                                .message("Created successfully")
                                                .data(result)
                                                .build());
        }

        @PutMapping("/{id}")
        @PreAuthorize("hasAnyRole('STAFF', 'ADMIN')")
        public ResponseEntity<SuccessResDto<ShipmentResDto>> update(
                        @PathVariable Long id,
                        @Valid @RequestBody ShipmentUpdateReqDto shipmentUpdateReqDto) {

                ShipmentResDto result = this.shipmentSvc.update(id, shipmentUpdateReqDto);

                return ResponseEntity.ok(
                                SuccessResDto.<ShipmentResDto>builder()
                                                .statusCode(200)
                                                .message("Updated successfully")
                                                .data(result)
                                                .build());
        }

        @PutMapping("/{id}/status")
        @PreAuthorize("hasAnyRole('STAFF', 'ADMIN')")
        public ResponseEntity<SuccessResDto<ShipmentResDto>> updateStatus(
                        @PathVariable Long id,
                        @Valid @RequestBody ShipmentStatusReqDto shipmentStatusReqDto) {

                ShipmentResDto result = this.shipmentSvc.updateStatus(id, shipmentStatusReqDto);

                return ResponseEntity.ok(
                                SuccessResDto.<ShipmentResDto>builder()
                                                .statusCode(200)
                                                .message("Updated successfully")
                                                .data(result)
                                                .build());
        }

        @GetMapping("/tracking-code/{trackingCode}")
        public ResponseEntity<SuccessResDto<ShipmentResDto>> getByTrackingCode(
                        @PathVariable String trackingCode) {

                ShipmentResDto result = this.shipmentSvc.getByTrackingCode(trackingCode);

                return ResponseEntity.ok(
                                SuccessResDto.<ShipmentResDto>builder()
                                                .statusCode(200)
                                                .message("Found successfully")
                                                .data(result)
                                                .build());
        }

        @GetMapping("/{id}")
        public ResponseEntity<SuccessResDto<ShipmentResDto>> getById(
                        @PathVariable Long id) {

                ShipmentResDto result = this.shipmentSvc.getById(id);

                return ResponseEntity.ok(
                                SuccessResDto.<ShipmentResDto>builder()
                                                .statusCode(200)
                                                .message("Found successfully")
                                                .data(result)
                                                .build());
        }

        @GetMapping
        @PreAuthorize("hasAnyRole('STAFF', 'ADMIN')")
        public ResponseEntity<?> getAll(
                        @RequestParam(defaultValue = "") String keyword,
                        @RequestParam(required = false) ShipmentStatusEnum status,
                        @RequestParam(defaultValue = "0") int page,
                        @RequestParam(defaultValue = "20") int size,
                        @RequestParam(defaultValue = "id,asc") String[] sort) {

                Pageable pageable = PageableUtil.createPageable(page, size, sort);

                Page<ShipmentResDto> result = this.shipmentSvc.getAll(keyword, status, pageable);

                return ResponseEntity.ok(
                                SuccessResDto.builder()
                                                .statusCode(200)
                                                .message("Found successfully")
                                                .data(result.getContent())
                                                .pagination(new PageResDto(result))
                                                .build());
        }

        @GetMapping("{trackingCode}/tracking")
        public ResponseEntity<?> findAllByShipmentTrackingCode(
                        @PathVariable String trackingCode) {

                List<ShipmentTrackingResDto> result = this.shipmentTrackingSvc
                                .findAllByShipmentTrackingCode(trackingCode);

                return ResponseEntity.ok(
                                SuccessResDto.builder()
                                                .statusCode(200)
                                                .message("Found successfully")
                                                .data(result)
                                                .build());
        }

        @GetMapping("/recent")
        public ResponseEntity<?> getRecent(
                        @RequestParam(defaultValue = "0") int page,
                        @RequestParam(defaultValue = "20") int size,
                        @RequestParam(defaultValue = "id,asc") String[] sort) {

                Pageable pageable = PageableUtil.createPageable(page, size, sort);

                Page<ShipmentResDto> result = this.shipmentSvc.getRecent(pageable);

                return ResponseEntity.ok(
                                SuccessResDto.builder()
                                                .statusCode(200)
                                                .message("Found successfully")
                                                .data(result.getContent())
                                                .pagination(new PageResDto(result))
                                                .build());
        }

}
