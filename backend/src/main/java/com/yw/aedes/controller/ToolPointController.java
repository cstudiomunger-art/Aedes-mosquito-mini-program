package com.yw.aedes.controller;

import com.yw.aedes.dto.response.ToolPointResponse;
import com.yw.aedes.service.IToolPointService;
import com.yw.aedes.utils.CommonResponseUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;

/**
 * Tool Distribution Point Controller
 */
@RestController
@RequestMapping("/api/v1/tool-points")
@RequiredArgsConstructor
public class ToolPointController {

    private final IToolPointService toolPointService;

    /**
     * Get nearest tool distribution point
     * 获取最近的工具投放点
     */
    /**
     * Get all tool distribution points
     * 获取所有工具投放点
     */
    @GetMapping
    public CommonResponseUtil.CommonResponse<Object> getAllPoints(
            @RequestParam(required = false) String keyword,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize) {
        // TODO: Implement pagination and search in service
        // Currently returning all points for simplicity as service method might be missing
        return CommonResponseUtil.success(toolPointService.getAllPoints());
    }

    @GetMapping("/nearest")
    public CommonResponseUtil.CommonResponse<ToolPointResponse> getNearestPoint(
            @RequestParam BigDecimal latitude,
            @RequestParam BigDecimal longitude,
            @RequestParam(defaultValue = "5000") Integer radius) {
        ToolPointResponse point = toolPointService.getNearestPoint(latitude, longitude, radius);
        return CommonResponseUtil.success(point);
    }
}

