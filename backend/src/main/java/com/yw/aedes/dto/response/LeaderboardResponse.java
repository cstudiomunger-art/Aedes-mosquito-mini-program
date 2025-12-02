package com.yw.aedes.dto.response;

import lombok.Builder;
import lombok.Data;

import java.util.List;

/**
 * Leaderboard Response DTO
 */
@Data
@Builder
public class LeaderboardResponse {
    private List<LeaderboardItem> items;

    @Data
    @Builder
    public static class LeaderboardItem {
        private Integer rank;
        private UserInfo user;
        private Long value;

        @Data
        @Builder
        public static class UserInfo {
            private Long id;
            private String nickname;
            private String avatarUrl;
        }
    }
}

