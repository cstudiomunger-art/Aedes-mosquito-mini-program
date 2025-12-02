package com.yw.aedes.controller;

import com.yw.aedes.dto.request.CompleteCleaningRequest;
import com.yw.aedes.dto.request.ReportPointRequest;
import com.yw.aedes.dto.response.PointResponse;
import com.yw.aedes.dto.response.ReportPointResponse;
import com.yw.aedes.entity.User;
import com.yw.aedes.service.IPatrolPointService;
import com.yw.aedes.utils.CommonResponseUtil;
import javax.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

/**
 * Patrol Point Controller
 * 
 * @author yw
 */
@RestController
@RequestMapping("/api/v1/community")
@RequiredArgsConstructor
public class PatrolPointController {

    private final IPatrolPointService patrolPointService;

    /**
     * Report a patrol point
     */
    @PostMapping("/reports")
    public CommonResponseUtil.CommonResponse<ReportPointResponse> reportPoint(
            Authentication authentication,
            @Valid @RequestBody ReportPointRequest request) {
        User user = (User) authentication.getPrincipal();
        ReportPointResponse response = patrolPointService.reportPoint(user.getId(), request);
        return CommonResponseUtil.success(response);
    }

    /**
     * Get nearby points
     */
    @GetMapping("/reports/nearby")
    public CommonResponseUtil.CommonResponse<List<PointResponse>> getNearbyPoints(
            @RequestParam BigDecimal latitude,
            @RequestParam BigDecimal longitude,
            @RequestParam(defaultValue = "1000") Integer radius) {
        List<PointResponse> points = patrolPointService.getNearbyPoints(latitude, longitude, radius);
        return CommonResponseUtil.success(points);
    }

    /**
     * Get my reports
     */
    @GetMapping("/reports/my")
    public CommonResponseUtil.CommonResponse<Page<PointResponse>> getMyReports(
            Authentication authentication,
            @RequestParam(defaultValue = "0") Integer page,
            @RequestParam(defaultValue = "10") Integer size) {
        User user = (User) authentication.getPrincipal();
        Page<PointResponse> points = patrolPointService.getMyReports(user.getId(), page, size);
        return CommonResponseUtil.success(points);
    }

    /**
     * Get point detail
     */
    @GetMapping("/reports/{id}")
    public CommonResponseUtil.CommonResponse<PointResponse> getPointDetail(@PathVariable Long id) {
        PointResponse point = patrolPointService.getPointDetail(id);
        return CommonResponseUtil.success(point);
    }

    /**
     * Complete cleaning (upload cleaned photo and tool return photo)
     * 完成清理（上传清理后照片和工具归还照片）
     */
    @PostMapping("/reports/{id}/complete")
    public CommonResponseUtil.CommonResponse<PointResponse> completeCleaning(
            Authentication authentication,
            @PathVariable Long id,
            @Valid @RequestBody CompleteCleaningRequest request) {
        User user = (User) authentication.getPrincipal();
        PointResponse point = patrolPointService.completeCleaning(user.getId(), id, request);
        return CommonResponseUtil.success(point);
    }
}

