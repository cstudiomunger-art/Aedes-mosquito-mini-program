package com.yw.aedes.controller;

import com.yw.aedes.dto.response.DashboardSummaryResponse;
import com.yw.aedes.dto.response.LeaderboardResponse;
import com.yw.aedes.service.IDashboardService;
import com.yw.aedes.utils.CommonResponseUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

/**
 * Dashboard Controller
 * 
 * @author yw
 */
@RestController
@RequestMapping("/api/v1/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final IDashboardService dashboardService;

    /**
     * Get dashboard summary
     */
    @GetMapping("/summary")
    public CommonResponseUtil.CommonResponse<DashboardSummaryResponse> getSummary() {
        DashboardSummaryResponse summary = dashboardService.getSummary();
        return CommonResponseUtil.success(summary);
    }

    /**
     * Get leaderboard
     */
    @GetMapping("/leaderboard")
    public CommonResponseUtil.CommonResponse<LeaderboardResponse> getLeaderboard(
            @RequestParam(defaultValue = "points") String type) {
        LeaderboardResponse leaderboard = dashboardService.getLeaderboard(type);
        return CommonResponseUtil.success(leaderboard);
    }
}

