package com.yw.aedes.service.impl;

import com.yw.aedes.consts.ErrorCode;
import com.yw.aedes.dto.request.UpdatePointsConfigRequest;
import com.yw.aedes.dto.response.PointsConfigResponse;
import com.yw.aedes.entity.PointsConfig;
import com.yw.aedes.exception.BusinessException;
import com.yw.aedes.repository.PointsConfigRepository;
import com.yw.aedes.service.IPointsConfigService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Points Config Service Implementation
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class PointsConfigServiceImpl implements IPointsConfigService {

    private final PointsConfigRepository configRepository;

    @Override
    public List<PointsConfigResponse> getAllConfigs() {
        List<PointsConfig> configs = configRepository.findAll();
        return configs.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public Integer getConfigValue(String key, Integer defaultValue) {
        return configRepository.findByConfigKey(key)
                .map(PointsConfig::getConfigValue)
                .orElse(defaultValue);
    }

    @Override
    @Transactional
    public PointsConfigResponse updateConfig(Long id, UpdatePointsConfigRequest request) {
        PointsConfig config = configRepository.findById(id)
                .orElseThrow(() -> new BusinessException(ErrorCode.POINT_NOT_FOUND, "Points config not found"));

        config.setConfigValue(request.getConfigValue());
        if (request.getDescription() != null) {
            config.setDescription(request.getDescription());
        }
        config.setUpdatedAt(java.time.LocalDateTime.now());
        config = configRepository.save(config);

        return convertToResponse(config);
    }

    private PointsConfigResponse convertToResponse(PointsConfig config) {
        return PointsConfigResponse.builder()
                .id(config.getId())
                .configKey(config.getConfigKey())
                .configValue(config.getConfigValue())
                .description(config.getDescription())
                .createdAt(config.getCreatedAt().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME))
                .updatedAt(config.getUpdatedAt().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME))
                .build();
    }
}

