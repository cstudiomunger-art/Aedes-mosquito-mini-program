package com.yw.aedes.dto.response;

import lombok.Builder;
import lombok.Data;

/**
 * Report Point Response DTO
 */
@Data
@Builder
public class ReportPointResponse {
    private Long id;
    private String status;
    private Integer pointsEarned;
    private Long nearestToolPointId; // 最近工具投放点ID（可选）
}

