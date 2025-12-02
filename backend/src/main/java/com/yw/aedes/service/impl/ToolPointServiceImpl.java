package com.yw.aedes.service.impl;

import com.yw.aedes.dto.response.ToolPointResponse;
import com.yw.aedes.entity.ToolDistributionPoint;
import com.yw.aedes.repository.ToolDistributionPointRepository;
import com.yw.aedes.service.IToolPointService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

/**
 * Tool Distribution Point Service Implementation
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class ToolPointServiceImpl implements IToolPointService {

    private final ToolDistributionPointRepository toolPointRepository;

    @Override
    public ToolPointResponse getNearestPoint(BigDecimal latitude, BigDecimal longitude, Integer radius) {
        List<ToolDistributionPoint> allPoints = toolPointRepository.findAll();
        
        if (allPoints == null || allPoints.isEmpty()) {
            return null;
        }

        // 计算所有点的距离，找到最近的
        ToolDistributionPoint nearest = null;
        double minDistance = Double.MAX_VALUE;

        for (ToolDistributionPoint point : allPoints) {
            double distance = calculateDistance(
                latitude.doubleValue(), 
                longitude.doubleValue(),
                point.getLatitude().doubleValue(),
                point.getLongitude().doubleValue()
            );

            if (distance <= radius && distance < minDistance) {
                minDistance = distance;
                nearest = point;
            }
        }

        if (nearest == null) {
            return null;
        }

        return ToolPointResponse.builder()
                .id(nearest.getId())
                .name(nearest.getName())
                .address(nearest.getAddress())
                .latitude(nearest.getLatitude())
                .longitude(nearest.getLongitude())
                .description(nearest.getDescription())
                .contactPhone(nearest.getContactPhone())
                .distance((int) Math.round(minDistance))
                .build();
    }

    @Override
    public List<ToolPointResponse> getAllPoints() {
        List<ToolDistributionPoint> points = toolPointRepository.findAll();
        return points.stream()
                .map(point -> ToolPointResponse.builder()
                        .id(point.getId())
                        .name(point.getName())
                        .address(point.getAddress())
                        .latitude(point.getLatitude())
                        .longitude(point.getLongitude())
                        .description(point.getDescription())
                        .contactPhone(point.getContactPhone())
                        .build())
                .collect(java.util.stream.Collectors.toList());
    }

    /**
     * Calculate distance between two points using Haversine formula
     * 使用 Haversine 公式计算两点之间的距离（米）
     */
    private double calculateDistance(double lat1, double lon1, double lat2, double lon2) {
        final int R = 6371000; // 地球半径（米）

        double latDistance = Math.toRadians(lat2 - lat1);
        double lonDistance = Math.toRadians(lon2 - lon1);

        double a = Math.sin(latDistance / 2) * Math.sin(latDistance / 2)
                + Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2))
                * Math.sin(lonDistance / 2) * Math.sin(lonDistance / 2);

        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

        return R * c;
    }
}

