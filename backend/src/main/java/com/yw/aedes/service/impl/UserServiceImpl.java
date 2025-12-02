package com.yw.aedes.service.impl;

import com.yw.aedes.dto.request.AdminUpdateUserRequest;
import com.yw.aedes.dto.request.UpdateUserRequest;
import com.yw.aedes.dto.response.AchievementResponse;
import com.yw.aedes.dto.response.LoginResponse;
import com.yw.aedes.dto.response.UserResponse;
import com.yw.aedes.entity.Achievement;
import com.yw.aedes.entity.User;
import com.yw.aedes.entity.UserAchievement;
import com.yw.aedes.enums.UserRoleEnum;
import com.yw.aedes.repository.AchievementRepository;
import com.yw.aedes.repository.CommunityPatrolPointRepository;
import com.yw.aedes.repository.SopTaskLogRepository;
import com.yw.aedes.repository.UserAchievementRepository;
import com.yw.aedes.repository.UserRepository;
import com.yw.aedes.service.IUserService;
import com.yw.aedes.utils.JwtUtil;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.reactive.function.client.WebClient;

import java.time.Duration;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * User Service Implementation
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class UserServiceImpl implements IUserService {

    private final UserRepository userRepository;
    private final UserAchievementRepository userAchievementRepository;
    private final AchievementRepository achievementRepository;
    private final CommunityPatrolPointRepository patrolPointRepository;
    private final SopTaskLogRepository sopTaskLogRepository;
    private final com.yw.aedes.service.WechatService wechatService;
    private final JwtUtil jwtUtil;

    @Override
    @Transactional
    public LoginResponse wechatLogin(String code) {
        String openid = wechatService.getOpenid(code);
        return loginOrRegister(openid, null);
    }

    @Override
    @Transactional
    public LoginResponse wechatPhoneLogin(String loginCode, String phoneCode) {
        String openid = wechatService.getOpenid(loginCode);
        String phone = wechatService.getPhone(phoneCode);
        return loginOrRegister(openid, phone);
    }

    private LoginResponse loginOrRegister(String openid, String phone) {
        User user = userRepository.findByOpenid(openid)
                .map(existingUser -> {
                    if (phone != null && !phone.equals(existingUser.getPhone())) {
                        existingUser.setPhone(phone);
                        return userRepository.save(existingUser);
                    }
                    return existingUser;
                })
                .orElseGet(() -> {
                    User newUser = User.builder()
                            .openid(openid)
                            .nickname("WeChat User")
                            .avatarUrl("")
                            .phone(phone)
                            .role(UserRoleEnum.USER)
                            .points(0)
                            .level(1)
                            .build();
                    return userRepository.save(newUser);
                });

        String token = jwtUtil.generateToken(user.getId());

        return LoginResponse.builder()
                .token(token)
                .userInfo(LoginResponse.UserInfo.builder()
                        .id(user.getId())
                        .nickname(user.getNickname())
                        .avatarUrl(user.getAvatarUrl())
                        .role(user.getRole().getCode())
                        .points(user.getPoints())
                        .level(user.getLevel())
                        .build())
                .build();
    }

    @Override
    public UserResponse getCurrentUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return convertToUserResponse(user);
    }

    @Override
    @Transactional
    public UserResponse updateUser(Long userId, UpdateUserRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setNickname(request.getNickname());
        user.setAvatarUrl(request.getAvatarUrl());
        User updatedUser = userRepository.save(user);
        return convertToUserResponse(updatedUser);
    }

    @Override
    public List<AchievementResponse> getUserAchievements(Long userId) {
        List<UserAchievement> userAchievements = userAchievementRepository.findByUserId(userId);
        return userAchievements.stream()
                .map(ua -> {
                    Achievement achievement = ua.getAchievement();
                    return AchievementResponse.builder()
                            .achievement(AchievementResponse.AchievementInfo.builder()
                                    .id(achievement.getId().intValue())
                                    .name(achievement.getName())
                                    .description(achievement.getDescription())
                                    .iconUrl(achievement.getIcon())
                                    .build())
                            .unlockedAt(ua.getUnlockedAt().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME))
                            .build();
                })
                .collect(Collectors.toList());
    }



    @Override
    public Page<UserResponse> getAllUsers(Integer page, Integer size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<User> users = userRepository.findAll(pageable);
        return users.map(this::convertToUserResponse);
    }

    @Override
    @Transactional
    public UserResponse deductPoints(Long userId, Integer points) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        int newPoints = Math.max(0, user.getPoints() - points);
        user.setPoints(newPoints);
        User updatedUser = userRepository.save(user);
        
        return convertToUserResponse(updatedUser);
    }

    @Override
    @Transactional
    public UserResponse updateUserByAdmin(Long userId, AdminUpdateUserRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        user.setNickname(request.getNickname());
        if (request.getAvatarUrl() != null) {
            user.setAvatarUrl(request.getAvatarUrl());
        }
        user.setRole(UserRoleEnum.fromCode(request.getRole()));
        user.setPoints(request.getPoints());
        user.setLevel(request.getLevel());
        
        User updatedUser = userRepository.save(user);
        return convertToUserResponse(updatedUser);
    }

    @Override
    @Transactional
    public void deleteUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        // 删除用户相关的成就记录
        userAchievementRepository.deleteByUserId(userId);
        
        // 删除用户相关的 SOP 任务日志
        sopTaskLogRepository.deleteByUserId(userId);
        
        // 删除用户相关的孳生地上报记录（先删除 reporter 关联，再删除 cleaner 关联）
        patrolPointRepository.deleteByReporterId(userId);
        patrolPointRepository.deleteByCleanerId(userId);
        
        // 删除用户
        userRepository.delete(user);
    }

    private UserResponse convertToUserResponse(User user) {
        return UserResponse.builder()
                .id(user.getId())
                .nickname(user.getNickname())
                .avatarUrl(user.getAvatarUrl())
                .role(user.getRole().getCode())
                .points(user.getPoints())
                .level(user.getLevel())
                .createdAt(user.getCreatedAt().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME))
                .build();
    }
}

