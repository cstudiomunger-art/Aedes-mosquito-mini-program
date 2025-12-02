package com.yw.aedes.dto.response;

import lombok.Builder;
import lombok.Data;

/**
 * Role Info Response DTO
 * 角色信息响应DTO
 */
@Data
@Builder
public class RoleInfoResponse {
    private String code;
    private String name;
    private String description;
    private Integer userCount;
    private String[] permissions;
}

