package com.yw.aedes.service;

import com.yw.aedes.dto.request.UpdatePointsConfigRequest;
import com.yw.aedes.dto.response.PointsConfigResponse;

import java.util.List;

/**
 * Points Config Service Interface
 */
public interface IPointsConfigService {
    /**
     * Get all points configs
     */
    List<PointsConfigResponse> getAllConfigs();

    /**
     * Get config by key
     */
    Integer getConfigValue(String key, Integer defaultValue);

    /**
     * Update config
     */
    PointsConfigResponse updateConfig(Long id, UpdatePointsConfigRequest request);
}

