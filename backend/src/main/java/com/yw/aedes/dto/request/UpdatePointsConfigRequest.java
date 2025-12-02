package com.yw.aedes.dto.request;

import lombok.Data;

import javax.validation.constraints.Min;
import javax.validation.constraints.NotNull;

/**
 * Update Points Config Request DTO
 */
@Data
public class UpdatePointsConfigRequest {
    @NotNull(message = "Config value cannot be null")
    @Min(value = 0, message = "Config value must be >= 0")
    private Integer configValue;

    private String description;
}

