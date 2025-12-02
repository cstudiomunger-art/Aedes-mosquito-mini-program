package com.yw.aedes.controller;

import com.yw.aedes.dto.request.AdminLoginRequest;
import com.yw.aedes.dto.request.WechatLoginRequest;
import com.yw.aedes.dto.response.LoginResponse;
import com.yw.aedes.entity.User;
import com.yw.aedes.enums.UserRoleEnum;
import com.yw.aedes.repository.UserRepository;
import com.yw.aedes.service.IUserService;
import com.yw.aedes.utils.CommonResponseUtil;
import com.yw.aedes.utils.JwtUtil;
import javax.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

/**
 * Authentication Controller
 * 
 * @author yw
 */
@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthController {

    private final IUserService userService;
    private final UserRepository userRepository;
    private final JwtUtil jwtUtil;

    /**
     * WeChat login
     */
    @PostMapping("/login/wechat")
    public CommonResponseUtil.CommonResponse<LoginResponse> wechatLogin(
            @Valid @RequestBody WechatLoginRequest request) {
        LoginResponse response = userService.wechatLogin(request.getCode());
        return CommonResponseUtil.success(response);
    }

    @PostMapping("/login/wechat-phone")
    public CommonResponseUtil.CommonResponse<LoginResponse> wechatPhoneLogin(
            @Valid @RequestBody com.yw.aedes.dto.request.WechatPhoneLoginRequest request) {
        LoginResponse response = userService.wechatPhoneLogin(request.getLoginCode(), request.getPhoneCode());
        return CommonResponseUtil.success(response);
    }

    /**
     * Admin login
     * 管理员登录（简化版：使用用户名和密码，实际项目中应该使用更安全的认证方式）
     */
    @PostMapping("/login/admin")
    public CommonResponseUtil.CommonResponse<LoginResponse> adminLogin(
            @Valid @RequestBody AdminLoginRequest request) {
        // 查找管理员用户（role为ADMIN）
        User admin = userRepository.findByNickname(request.getUsername())
                .filter(user -> user.getRole() == UserRoleEnum.ADMIN)
                .orElseThrow(() -> new RuntimeException("管理员不存在或密码错误"));
        
        // 简化版：直接比较密码（实际应该使用加密密码）
        // 这里为了简化，假设密码就是"admin123"
        if (!"admin123".equals(request.getPassword())) {
            throw new RuntimeException("管理员不存在或密码错误");
        }
        
        String token = jwtUtil.generateToken(admin.getId());
        
        LoginResponse response = LoginResponse.builder()
                .token(token)
                .userInfo(LoginResponse.UserInfo.builder()
                        .id(admin.getId())
                        .nickname(admin.getNickname())
                        .avatarUrl(admin.getAvatarUrl())
                        .role(admin.getRole().getCode())
                        .points(admin.getPoints())
                        .level(admin.getLevel())
                        .build())
                .build();
        
        return CommonResponseUtil.success(response);
    }
}

