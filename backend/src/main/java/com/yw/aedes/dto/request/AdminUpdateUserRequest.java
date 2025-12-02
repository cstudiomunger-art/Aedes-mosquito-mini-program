package com.yw.aedes.dto.request;

import lombok.Data;

import javax.validation.constraints.Min;
import javax.validation.constraints.NotBlank;

/**
 * Admin Update User Request DTO
 * 管理员更新用户请求DTO
 */
@Data
public class AdminUpdateUserRequest {
    @NotBlank(message = "Nickname cannot be empty")
    private String nickname;

    private String avatarUrl;

    @NotBlank(message = "Role cannot be empty")
    private String role;

    @Min(value = 0, message = "Points must be non-negative")
    private Integer points;

    @Min(value = 1, message = "Level must be at least 1")
    private Integer level;
}

