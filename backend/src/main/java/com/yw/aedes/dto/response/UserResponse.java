package com.yw.aedes.dto.response;

import lombok.Builder;
import lombok.Data;

/**
 * User Response DTO
 */
@Data
@Builder
public class UserResponse {
    private Long id;
    private String nickname;
    private String avatarUrl;
    private String role;
    private Integer points;
    private Integer level;
    private String createdAt;
}

