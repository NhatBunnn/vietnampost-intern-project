package com.shiptrack.mapper;

import org.mapstruct.Mapper;

import com.shiptrack.dto.request.CustomerReqDto;
import com.shiptrack.dto.response.CustomerResDto;
import com.shiptrack.entity.Customer;

@Mapper(componentModel = "spring")
public interface CustomerMapper {

    CustomerResDto toDto(Customer customer);

    Customer toEntity(CustomerReqDto customerReqDto);
}
