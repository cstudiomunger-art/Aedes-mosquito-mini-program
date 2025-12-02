package com.yw.aedes.dto.response;

import lombok.Builder;
import lombok.Data;

/**
 * Dashboard Summary Response DTO
 */
@Data
@Builder
public class DashboardSummaryResponse {
    private Integer totalUsers; // 总用户数
    private Integer totalReports; // 总上报数
    private Integer pendingReports; // 待处理上报数（状态为PENDING的）
    private Integer cleanedReportsToday; // 今日已清理数
    private Integer activeUsers; // 活跃用户数
}

