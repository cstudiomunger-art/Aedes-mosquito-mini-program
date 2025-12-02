package com.yw.aedes.dto.request;

import lombok.Data;

import javax.validation.constraints.NotBlank;

/**
 * Complete Cleaning Request DTO
 * 完成清理请求（上传清理后照片和工具归还照片）
 */
@Data
public class CompleteCleaningRequest {
    @NotBlank(message = "Cleaned photo URL cannot be empty")
    private String cleanedPhotoUrl;
    
    @NotBlank(message = "Tool return photo URL cannot be empty")
    private String toolReturnPhotoUrl;
}

