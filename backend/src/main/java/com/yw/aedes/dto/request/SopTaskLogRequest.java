package com.yw.aedes.dto.request;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import lombok.Data;

/**
 * SOP Task Log Request DTO
 */
@Data
public class SopTaskLogRequest {
    @NotNull(message = "SOP task ID cannot be null")
    private Integer sopTaskId;

    @NotBlank(message = "Action cannot be empty")
    private String action;

    private String arPhotoUrl;
}

