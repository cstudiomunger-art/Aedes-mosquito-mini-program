package com.yw.aedes.dto.response;

import lombok.Builder;
import lombok.Data;

/**
 * Achievement Response DTO
 */
@Data
@Builder
public class AchievementResponse {
    private AchievementInfo achievement;
    private String unlockedAt;

    @Data
    @Builder
    public static class AchievementInfo {
        private Integer id;
        private String name;
        private String description;
        private String iconUrl;
    }
}

