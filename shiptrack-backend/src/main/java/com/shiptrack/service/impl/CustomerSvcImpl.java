package com.shiptrack.service.impl;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.shiptrack.code.ErrorCode;
import com.shiptrack.dto.request.CustomerReqDto;
import com.shiptrack.dto.response.CustomerResDto;
import com.shiptrack.entity.Customer;
import com.shiptrack.mapper.CustomerMapper;
import com.shiptrack.repository.CustomerRepo;
import com.shiptrack.service.CustomerSvc;
import com.shiptrack.exception.ApiException;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class CustomerSvcImpl implements CustomerSvc {
    // Mapper
    private final CustomerMapper customerMapper;

    // Repository
    private final CustomerRepo customerRepo;

    @Override
    public CustomerResDto create(CustomerReqDto customerReqDto) {

        Customer customer = customerMapper.toEntity(customerReqDto);

        customerRepo.save(customer);

        return customerMapper.toDto(customer);
    }

    @Override
    public CustomerResDto update(Long id, CustomerReqDto customerReqDto) {

        Customer customer = customerRepo.findById(id)
                .orElseThrow(() -> new ApiException(ErrorCode.CUSTOMER_NOT_FOUND));

        if (customerReqDto.getFullName() != null) {
            customer.setFullName(customerReqDto.getFullName());
        }

        if (customerReqDto.getPhone() != null) {
            customer.setPhone(customerReqDto.getPhone());
        }

        if (customerReqDto.getEmail() != null) {
            customer.setEmail(customerReqDto.getEmail());
        }

        if (customerReqDto.getAddress() != null) {
            customer.setAddress(customerReqDto.getAddress());
        }

        customerRepo.save(customer);

        return customerMapper.toDto(customer);
    }

    @Override
    public Page<CustomerResDto> findAll(String keyword, Pageable pageable) {

        Page<Customer> customers = customerRepo.findAll(keyword, pageable);

        return customers.map((customer) -> {
            CustomerResDto customerResDto = customerMapper.toDto(customer);
            customerResDto.setCreatedAt(customer.getCreatedAt().toString());
            return customerResDto;
        });
    }
}
