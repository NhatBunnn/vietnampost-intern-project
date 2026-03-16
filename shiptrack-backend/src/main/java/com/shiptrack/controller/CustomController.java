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

import com.shiptrack.dto.request.CustomerReqDto;
import com.shiptrack.dto.response.CustomerResDto;
import com.shiptrack.service.CustomerSvc;
import com.shiptrack.util.PageableUtil;

import jakarta.validation.Valid;

import com.shiptrack.dto.common.SuccessResDto;
import com.shiptrack.dto.common.PageResDto;

import lombok.AllArgsConstructor;

@AllArgsConstructor
@PreAuthorize("hasAnyRole('STAFF', 'ADMIN')")
@RestController
@RequestMapping("/api/v1/customers")
public class CustomController {
        private final CustomerSvc customerSvc;

        @PostMapping
        public ResponseEntity<SuccessResDto<Boolean>> create(@Valid @RequestBody CustomerReqDto customerReqDto) {

                this.customerSvc.create(customerReqDto);

                return ResponseEntity.status(201).body(
                                SuccessResDto.<Boolean>builder()
                                                .statusCode(201)
                                                .message("Created successfully")
                                                .data(null)
                                                .build());
        }

        @PutMapping("/{id}")
        public ResponseEntity<SuccessResDto<Boolean>> update(
                        @PathVariable Long id,
                        @Valid @RequestBody CustomerReqDto customerReqDto) {

                this.customerSvc.update(id, customerReqDto);

                return ResponseEntity.ok(
                                SuccessResDto.<Boolean>builder()
                                                .statusCode(200)
                                                .message("Updated successfully")
                                                .data(null)
                                                .build());
        }

        @GetMapping
        public ResponseEntity<SuccessResDto<?>> findAll(
                        @RequestParam(defaultValue = "") String keyword,
                        @RequestParam(defaultValue = "0") int page,
                        @RequestParam(defaultValue = "20") int size,
                        @RequestParam(defaultValue = "id,asc") String[] sort) {

                Pageable pageable = PageableUtil.createPageable(page, size, sort);

                Page<CustomerResDto> customers = this.customerSvc.findAll(keyword, pageable);

                return ResponseEntity.ok(
                                SuccessResDto.builder()
                                                .statusCode(200)
                                                .message("Found successfully")
                                                .data(customers.getContent())
                                                .pagination(new PageResDto(customers))
                                                .build());
        }
}
