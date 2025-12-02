package com.yw.aedes.controller;

import com.yw.aedes.dto.request.UpdatePointsConfigRequest;
import com.yw.aedes.dto.response.PointsConfigResponse;
import com.yw.aedes.service.IPointsConfigService;
import com.yw.aedes.utils.CommonResponseUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;

/**
 * Points Config Controller
 * 积分配置管理接口
 */
@RestController
@RequestMapping("/api/v1/admin/points-config")
@RequiredArgsConstructor
public class PointsConfigController {

    private final IPointsConfigService pointsConfigService;

    /**
     * Get all points configs
     * 获取所有积分配置
     */
    @GetMapping
    public CommonResponseUtil.CommonResponse<List<PointsConfigResponse>> getAllConfigs() {
        List<PointsConfigResponse> configs = pointsConfigService.getAllConfigs();
        return CommonResponseUtil.success(configs);
    }

    /**
     * Update points config
     * 更新积分配置
     */
    @PutMapping("/{id}")
    public CommonResponseUtil.CommonResponse<PointsConfigResponse> updateConfig(
            @PathVariable Long id,
            @Valid @RequestBody UpdatePointsConfigRequest request) {
        PointsConfigResponse config = pointsConfigService.updateConfig(id, request);
        return CommonResponseUtil.success(config);
    }
}

