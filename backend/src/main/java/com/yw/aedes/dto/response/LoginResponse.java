package com.yw.aedes.dto.response;

import lombok.Builder;
import lombok.Data;

/**
 * Login Response DTO
 */
@Data
@Builder
public class LoginResponse {
    private String token;
    private UserInfo userInfo;

    @Data
    @Builder
    public static class UserInfo {
        private Long id;
        private String nickname;
        private String avatarUrl;
        private String role;
        private Integer points;
        private Integer level;
    }
}

