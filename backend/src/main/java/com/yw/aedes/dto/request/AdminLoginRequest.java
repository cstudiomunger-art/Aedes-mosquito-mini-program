package com.yw.aedes.dto.request;

import lombok.Data;

import javax.validation.constraints.NotBlank;

/**
 * Admin Login Request DTO
 */
@Data
public class AdminLoginRequest {
    @NotBlank(message = "Username cannot be empty")
    private String username;
    
    @NotBlank(message = "Password cannot be empty")
    private String password;
}

