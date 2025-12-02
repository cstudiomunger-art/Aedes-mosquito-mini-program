package com.yw.aedes.service;

import com.yw.aedes.dto.request.CompleteCleaningRequest;
import com.yw.aedes.dto.request.ReportPointRequest;
import com.yw.aedes.dto.response.PointResponse;
import com.yw.aedes.dto.response.ReportPointResponse;
import org.springframework.data.domain.Page;

import java.math.BigDecimal;
import java.util.List;

/**
 * Patrol Point Service Interface
 */
public interface IPatrolPointService {
    ReportPointResponse reportPoint(Long userId, ReportPointRequest request);
    List<PointResponse> getNearbyPoints(BigDecimal latitude, BigDecimal longitude, Integer radius);
    Page<PointResponse> getMyReports(Long userId, Integer page, Integer size);
    PointResponse getPointDetail(Long pointId);
    
    // User cleaning methods
    PointResponse completeCleaning(Long userId, Long pointId, CompleteCleaningRequest request);
    
    // Admin methods
    Page<PointResponse> getAllPoints(Integer page, Integer size, String status);
    PointResponse assignCleaner(Long pointId, Long cleanerId);
    PointResponse markCompleted(Long pointId);
}

