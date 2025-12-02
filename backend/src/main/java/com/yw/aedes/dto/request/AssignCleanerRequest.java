package com.yw.aedes.dto.request;

import lombok.Data;

import javax.validation.constraints.NotNull;

/**
 * Assign Cleaner Request DTO
 */
@Data
public class AssignCleanerRequest {
    @NotNull(message = "Cleaner ID cannot be null")
    private Long cleanerId;
}

