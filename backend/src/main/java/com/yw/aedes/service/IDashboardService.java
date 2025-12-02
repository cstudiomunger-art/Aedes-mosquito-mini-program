package com.yw.aedes.service;

import com.yw.aedes.dto.response.DashboardSummaryResponse;
import com.yw.aedes.dto.response.LeaderboardResponse;

/**
 * Dashboard Service Interface
 */
public interface IDashboardService {
    DashboardSummaryResponse getSummary();
    LeaderboardResponse getLeaderboard(String type);
}

