package com.yw.aedes.service;

import com.yw.aedes.dto.response.ToolPointResponse;

import java.math.BigDecimal;

/**
 * Tool Distribution Point Service Interface
 */
public interface IToolPointService {
    /**
     * Get nearest tool distribution point
     * 获取最近的工具投放点
     */
    ToolPointResponse getNearestPoint(BigDecimal latitude, BigDecimal longitude, Integer radius);
    
    /**
     * Get all tool distribution points
     * 获取所有工具投放点
     */
    java.util.List<ToolPointResponse> getAllPoints();
}

