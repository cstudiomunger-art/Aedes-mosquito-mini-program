package com.yw.aedes.dto.response;

import lombok.Builder;
import lombok.Data;

/**
 * SOP Task Response DTO
 */
@Data
@Builder
public class SopTaskResponse {
    private Integer id;
    private String area;
    private String title;
    private String description;
    private Integer pointsReward;
    private Boolean isCompletedToday;
}

