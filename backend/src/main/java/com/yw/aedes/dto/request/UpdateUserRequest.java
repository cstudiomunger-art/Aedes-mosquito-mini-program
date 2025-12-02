package com.yw.aedes.dto.request;

import javax.validation.constraints.NotBlank;
import lombok.Data;

/**
 * Update User Request DTO
 */
@Data
public class UpdateUserRequest {
    @NotBlank(message = "Nickname cannot be empty")
    private String nickname;

    private String avatarUrl;
}

