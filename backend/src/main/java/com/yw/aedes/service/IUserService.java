package com.yw.aedes.service;

import com.yw.aedes.dto.request.UpdateUserRequest;
import com.yw.aedes.dto.response.AchievementResponse;
import com.yw.aedes.dto.response.LoginResponse;
import com.yw.aedes.dto.response.UserResponse;
import org.springframework.data.domain.Page;

import java.util.List;

/**
 * User Service Interface
 */
public interface IUserService {
    LoginResponse wechatLogin(String code);
    LoginResponse wechatPhoneLogin(String loginCode, String phoneCode);
    UserResponse getCurrentUser(Long userId);
    UserResponse updateUser(Long userId, UpdateUserRequest request);
    List<AchievementResponse> getUserAchievements(Long userId);
    
    // Admin methods
    Page<UserResponse> getAllUsers(Integer page, Integer size);
    UserResponse updateUserByAdmin(Long userId, com.yw.aedes.dto.request.AdminUpdateUserRequest request);
    UserResponse deductPoints(Long userId, Integer points);
    void deleteUser(Long userId);
}

