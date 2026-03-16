package com.shiptrack.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import com.shiptrack.dto.response.UserResDto;

public interface UserSvc {
    UserResDto findCurrentUser();

    Page<UserResDto> findAllUsers(String keyword, Pageable pageable);
}
