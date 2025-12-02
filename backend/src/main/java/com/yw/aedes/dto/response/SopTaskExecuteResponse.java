package com.yw.aedes.dto.response;

import lombok.Builder;
import lombok.Data;

/**
 * SOP Task Execute Response DTO
 */
@Data
@Builder
public class SopTaskExecuteResponse {
    private Long logId;
    private Integer pointsEarned;
}

