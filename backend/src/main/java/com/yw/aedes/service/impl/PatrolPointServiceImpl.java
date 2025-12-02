package com.yw.aedes.service.impl;

import com.yw.aedes.consts.ErrorCode;
import com.yw.aedes.dto.request.CompleteCleaningRequest;
import com.yw.aedes.dto.request.ReportPointRequest;
import com.yw.aedes.dto.response.PointResponse;
import com.yw.aedes.dto.response.ReportPointResponse;
import com.yw.aedes.entity.CommunityPatrolPoint;
import com.yw.aedes.entity.User;
import com.yw.aedes.enums.PointStatusEnum;
import com.yw.aedes.exception.BusinessException;
import com.yw.aedes.repository.CommunityPatrolPointRepository;
import com.yw.aedes.repository.UserRepository;
import com.yw.aedes.service.IPatrolPointService;
import com.yw.aedes.service.IPointsConfigService;
import com.yw.aedes.service.IToolPointService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Patrol Point Service Implementation
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class PatrolPointServiceImpl implements IPatrolPointService {

    private final CommunityPatrolPointRepository pointRepository;
    private final UserRepository userRepository;
    private final IToolPointService toolPointService;
    private final IPointsConfigService pointsConfigService;

    @Override
    @Transactional
    public ReportPointResponse reportPoint(Long userId, ReportPointRequest request) {
        User reporter = userRepository.findById(userId)
                .orElseThrow(() -> new BusinessException(ErrorCode.USER_NOT_FOUND, "User not found"));

        CommunityPatrolPoint point = CommunityPatrolPoint.builder()
                .reporter(reporter)
                .latitude(request.getLatitude())
                .longitude(request.getLongitude())
                .description(request.getDescription())
                .address(request.getAddress())
                .photoUrl(request.getPhotoUrl())
                .status(PointStatusEnum.PENDING)
                .build();

        point = pointRepository.save(point);

        // 上报时先给上报奖励（从配置中读取）
        int reportReward = pointsConfigService.getConfigValue("report_points_reward", 20);
        reporter.setPoints(reporter.getPoints() + reportReward);
        userRepository.save(reporter);

        // 获取最近工具投放点
        Long nearestToolPointId = null;
        try {
            com.yw.aedes.dto.response.ToolPointResponse toolPoint = toolPointService.getNearestPoint(
                request.getLatitude(), 
                request.getLongitude(), 
                5000
            );
            if (toolPoint != null) {
                nearestToolPointId = toolPoint.getId();
            }
        } catch (Exception e) {
            log.warn("Failed to get nearest tool point", e);
        }

        return ReportPointResponse.builder()
                .id(point.getId())
                .status(point.getStatus().getCode())
                .pointsEarned(reportReward)
                .nearestToolPointId(nearestToolPointId)
                .build();
    }

    @Override
    public List<PointResponse> getNearbyPoints(BigDecimal latitude, BigDecimal longitude, Integer radius) {
        BigDecimal latRange = BigDecimal.valueOf(radius).divide(BigDecimal.valueOf(111000), 7, RoundingMode.HALF_UP);
        BigDecimal lngRange = BigDecimal.valueOf(radius)
                .divide(BigDecimal.valueOf(111000 * Math.cos(Math.toRadians(latitude.doubleValue()))), 7, RoundingMode.HALF_UP);

        BigDecimal minLat = latitude.subtract(latRange);
        BigDecimal maxLat = latitude.add(latRange);
        BigDecimal minLng = longitude.subtract(lngRange);
        BigDecimal maxLng = longitude.add(lngRange);

        List<CommunityPatrolPoint> points = pointRepository.findNearbyPoints(minLat, maxLat, minLng, maxLng);

        return points.stream()
                .map(this::convertToPointResponse)
                .collect(Collectors.toList());
    }

    @Override
    public Page<PointResponse> getMyReports(Long userId, Integer page, Integer size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<CommunityPatrolPoint> points = pointRepository.findByReporterId(userId, pageable);
        return points.map(this::convertToPointResponse);
    }

    @Override
    public PointResponse getPointDetail(Long pointId) {
        CommunityPatrolPoint point = pointRepository.findById(pointId)
                .orElseThrow(() -> new BusinessException(ErrorCode.POINT_NOT_FOUND, "Point not found"));
        return convertToPointResponse(point);
    }

    private PointResponse convertToPointResponse(CommunityPatrolPoint point) {
        PointResponse.PointResponseBuilder builder = PointResponse.builder()
                .id(point.getId())
                .latitude(point.getLatitude())
                .longitude(point.getLongitude())
                .description(point.getDescription())
                .address(point.getAddress())
                .photoUrl(point.getPhotoUrl())
                .cleanedPhotoUrl(point.getCleanedPhotoUrl())
                .toolReturnPhotoUrl(point.getToolReturnPhotoUrl())
                .status(point.getStatus().getCode())
                .createdAt(point.getCreatedAt());

        if (point.getReporter() != null) {
            builder.reporterId(point.getReporter().getId())
                    .reporterNickname(point.getReporter().getNickname());
        }

        if (point.getCleaner() != null) {
            builder.cleanerId(point.getCleaner().getId())
                    .cleanerNickname(point.getCleaner().getNickname());
        }

        if (point.getCleanedAt() != null) {
            builder.cleanedAt(point.getCleanedAt());
        }

        return builder.build();
    }

    @Override
    public Page<PointResponse> getAllPoints(Integer page, Integer size, String status) {
        Pageable pageable = PageRequest.of(page, size);
        Page<CommunityPatrolPoint> points;
        
        if (status != null && !status.isEmpty()) {
            try {
                PointStatusEnum statusEnum = PointStatusEnum.fromCode(status);
                points = pointRepository.findByStatus(statusEnum, pageable);
            } catch (IllegalArgumentException e) {
                points = pointRepository.findAll(pageable);
            }
        } else {
            points = pointRepository.findAll(pageable);
        }
        
        return points.map(this::convertToPointResponse);
    }

    @Override
    @Transactional
    public PointResponse assignCleaner(Long pointId, Long cleanerId) {
        CommunityPatrolPoint point = pointRepository.findById(pointId)
                .orElseThrow(() -> new BusinessException(ErrorCode.POINT_NOT_FOUND, "Point not found"));
        
        User cleaner = userRepository.findById(cleanerId)
                .orElseThrow(() -> new BusinessException(ErrorCode.USER_NOT_FOUND, "Cleaner not found"));
        
        point.setCleaner(cleaner);
        point.setStatus(PointStatusEnum.PROCESSING);
        point = pointRepository.save(point);
        
        return convertToPointResponse(point);
    }

    @Override
    @Transactional
    public PointResponse completeCleaning(Long userId, Long pointId, CompleteCleaningRequest request) {
        CommunityPatrolPoint point = pointRepository.findById(pointId)
                .orElseThrow(() -> new BusinessException(ErrorCode.POINT_NOT_FOUND, "Point not found"));
        
        // 验证是否是上报者本人
        if (!point.getReporter().getId().equals(userId)) {
            throw new BusinessException(ErrorCode.UNAUTHORIZED, "Only the reporter can complete cleaning");
        }
        
        // 验证状态
        if (point.getStatus() != PointStatusEnum.PENDING) {
            throw new BusinessException(ErrorCode.INVALID_STATUS, "Point is not in PENDING status");
        }
        
        // 更新清理后照片和工具归还照片
        point.setCleanedPhotoUrl(request.getCleanedPhotoUrl());
        point.setToolReturnPhotoUrl(request.getToolReturnPhotoUrl());
        point.setStatus(PointStatusEnum.COMPLETED);
        point.setCleanedAt(java.time.LocalDateTime.now());
        point = pointRepository.save(point);
        
        // 结算清理奖励积分（从配置中读取）
        int cleaningReward = pointsConfigService.getConfigValue("cleaning_points_reward", 50);
        User user = point.getReporter();
        user.setPoints(user.getPoints() + cleaningReward);
        userRepository.save(user);
        
        return convertToPointResponse(point);
    }

    @Override
    @Transactional
    public PointResponse markCompleted(Long pointId) {
        CommunityPatrolPoint point = pointRepository.findById(pointId)
                .orElseThrow(() -> new BusinessException(ErrorCode.POINT_NOT_FOUND, "Point not found"));
        
        point.setStatus(PointStatusEnum.COMPLETED);
        point.setCleanedAt(java.time.LocalDateTime.now());
        point = pointRepository.save(point);
        
        return convertToPointResponse(point);
    }
}

