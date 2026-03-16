package com.shiptrack.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import com.shiptrack.dto.request.CustomerReqDto;
import com.shiptrack.dto.response.CustomerResDto;

public interface CustomerSvc {

    CustomerResDto create(CustomerReqDto customerReqDto);

    CustomerResDto update(Long id, CustomerReqDto customerReqDto);

    Page<CustomerResDto> findAll(String keyword, Pageable pageable);

}
