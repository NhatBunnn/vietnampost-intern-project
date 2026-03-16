package com.shiptrack.security;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.shiptrack.code.ErrorCode;
import com.shiptrack.exception.ApiException;
import com.shiptrack.repository.UserRepo;
import com.shiptrack.entity.User;

import lombok.AllArgsConstructor;

@AllArgsConstructor
@Service
public class CustomUserDetailService implements UserDetailsService {
    private UserRepo userRepo;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        User user = userRepo.findByUsername(username)
                .orElseThrow(() -> new ApiException(ErrorCode.ID_NOT_FOUND));

        if (user == null)
            throw new ApiException(ErrorCode.USER_NOT_FOUND);

        return new CustomUserDetails(user);
    }

}
