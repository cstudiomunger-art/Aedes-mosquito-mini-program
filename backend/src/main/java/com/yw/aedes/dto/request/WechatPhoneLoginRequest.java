package com.yw.aedes.dto.request;

import lombok.Data;

import javax.validation.constraints.NotBlank;

@Data
public class WechatPhoneLoginRequest {
    @NotBlank(message = "Login code cannot be empty")
    private String loginCode;

    @NotBlank(message = "Phone code cannot be empty")
    private String phoneCode;
}
