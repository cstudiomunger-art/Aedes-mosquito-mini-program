package com.yw.aedes.dto.response;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;

/**
 * Tool Distribution Point Response DTO
 */
@Data
@Builder
public class ToolPointResponse {
    private Long id;
    private String name;
    private String address;
    private BigDecimal latitude;
    private BigDecimal longitude;
    private String description;
    private String contactPhone;
    private Integer distance; // 距离（米）
}

