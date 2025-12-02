package com.yw.aedes.controller;

import com.yw.aedes.dto.request.UpdateUserRequest;
import com.yw.aedes.dto.response.AchievementResponse;
import com.yw.aedes.dto.response.UserResponse;
import com.yw.aedes.entity.User;
import com.yw.aedes.service.IUserService;
import com.yw.aedes.utils.CommonResponseUtil;
import javax.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * User Controller
 * 
 * @author yw
 */
@RestController
@RequestMapping("/api/v1/users")
@RequiredArgsConstructor
public class UserController {

    private final IUserService userService;

    /**
     * Get current user information
     */
    @GetMapping("/me")
    public CommonResponseUtil.CommonResponse<UserResponse> getCurrentUser(Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        UserResponse response = userService.getCurrentUser(user.getId());
        return CommonResponseUtil.success(response);
    }

    /**
     * Update user information
     */
    @PutMapping("/me")
    public CommonResponseUtil.CommonResponse<UserResponse> updateUser(
            Authentication authentication,
            @Valid @RequestBody UpdateUserRequest request) {
        User user = (User) authentication.getPrincipal();
        UserResponse response = userService.updateUser(user.getId(), request);
        return CommonResponseUtil.success(response);
    }

    /**
     * Get user achievements list
     */
    @GetMapping("/me/achievements")
    public CommonResponseUtil.CommonResponse<List<AchievementResponse>> getUserAchievements(
            Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        List<AchievementResponse> achievements = userService.getUserAchievements(user.getId());
        return CommonResponseUtil.success(achievements);
    }
}
