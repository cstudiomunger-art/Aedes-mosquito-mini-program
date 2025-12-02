package com.yw.aedes.dto.response;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * Point Response DTO
 */
@Data
@Builder
public class PointResponse {
    private Long id;
    private BigDecimal latitude;
    private BigDecimal longitude;
    private String description;
    private String address;
    private String photoUrl;
    private String cleanedPhotoUrl;
    private String toolReturnPhotoUrl;
    private String status;
    private Long reporterId;
    private String reporterNickname;
    private Long cleanerId;
    private String cleanerNickname;
    private LocalDateTime createdAt;
    private LocalDateTime cleanedAt;
}

