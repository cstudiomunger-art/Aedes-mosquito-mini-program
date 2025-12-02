package com.yw.aedes.dto.response;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

/**
 * SOP Task Log Response DTO
 */
@Data
@Builder
public class SopTaskLogResponse {
    private Long id;
    private Integer sopTaskId;
    private String sopTaskTitle;
    private String action;
    private String arPhotoUrl;
    private LocalDateTime createdAt;
}

