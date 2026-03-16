package com.shiptrack.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.springframework.stereotype.Component;

import com.shiptrack.dto.request.UserReqDto;
import com.shiptrack.dto.response.UserResDto;
import com.shiptrack.entity.User;

@Component
@Mapper(componentModel = "spring")
public interface UserMapper {

    UserResDto toUserResDto(User user);

    User toUser(UserReqDto userReqDto);
}
