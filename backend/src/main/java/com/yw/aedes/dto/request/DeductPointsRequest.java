package com.yw.aedes.dto.request;

import lombok.Data;

import javax.validation.constraints.Min;
import javax.validation.constraints.NotNull;

/**
 * Deduct Points Request DTO
 */
@Data
public class DeductPointsRequest {
    @NotNull(message = "Points cannot be null")
    @Min(value = 1, message = "Points must be greater than 0")
    private Integer points;
}

