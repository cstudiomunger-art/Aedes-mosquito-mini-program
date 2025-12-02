package com.yw.aedes.dto.response;

import lombok.Builder;
import lombok.Data;

/**
 * Points Config Response DTO
 */
@Data
@Builder
public class PointsConfigResponse {
    private Long id;
    private String configKey;
    private Integer configValue;
    private String description;
    private String createdAt;
    private String updatedAt;
}

