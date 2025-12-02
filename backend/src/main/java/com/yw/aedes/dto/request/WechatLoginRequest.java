package com.yw.aedes.dto.request;

import javax.validation.constraints.NotBlank;
import lombok.Data;

/**
 * WeChat Login Request DTO
 */
@Data
public class WechatLoginRequest {
    @NotBlank(message = "Code cannot be empty")
    private String code;
}

