package com.shiptrack.service.impl;

import com.shiptrack.dto.response.UserResDto;
import com.shiptrack.entity.User;
import com.shiptrack.mapper.UserMapper;
import com.shiptrack.repository.UserRepo;
import com.shiptrack.security.SecurityUtil;
import com.shiptrack.service.UserSvc;

import lombok.AllArgsConstructor;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class UserSvcImpl implements UserSvc {
    // Repository
    private final UserRepo userRepo;

    // Mapper
    private final UserMapper userMapper;

    // Util
    private final SecurityUtil securityUtil;

    @Override
    public UserResDto findCurrentUser() {
        Long id = this.securityUtil.getCurrentUserId();
        User user = this.userRepo.findById(id).orElse(null);
        return this.userMapper.toUserResDto(user);
    }

    @Override
    public Page<UserResDto> findAllUsers(String keyword, Pageable pageable) {
        Page<User> users = this.userRepo.findAll(keyword, pageable);
        return users.map(this.userMapper::toUserResDto);
    }
}
