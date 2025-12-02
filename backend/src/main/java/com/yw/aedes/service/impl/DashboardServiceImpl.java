package com.yw.aedes.service.impl;

import com.yw.aedes.dto.response.DashboardSummaryResponse;
import com.yw.aedes.dto.response.LeaderboardResponse;
import com.yw.aedes.entity.CommunityPatrolPoint;
import com.yw.aedes.entity.User;
import com.yw.aedes.enums.PointStatusEnum;
import com.yw.aedes.repository.CommunityPatrolPointRepository;
import com.yw.aedes.repository.UserRepository;
import com.yw.aedes.service.IDashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

/**
 * Dashboard Service Implementation
 */
@Service
@RequiredArgsConstructor
public class DashboardServiceImpl implements IDashboardService {

    private final CommunityPatrolPointRepository pointRepository;
    private final UserRepository userRepository;

    @Override
    public DashboardSummaryResponse getSummary() {
        long totalUsers = userRepository.count();
        long totalReports = pointRepository.count();
        long pendingReports = pointRepository.findByStatus(PointStatusEnum.PENDING, PageRequest.of(0, 1)).getTotalElements();
        long cleanedReportsToday = pointRepository.countCleanedToday();
        long activeUsers = userRepository.count(); // 可以后续优化为有活动的用户数

        return DashboardSummaryResponse.builder()
                .totalUsers((int) totalUsers)
                .totalReports((int) totalReports)
                .pendingReports((int) pendingReports)
                .cleanedReportsToday((int) cleanedReportsToday)
                .activeUsers((int) activeUsers)
                .build();
    }

    @Override
    public LeaderboardResponse getLeaderboard(String type) {
        Pageable pageable = PageRequest.of(0, 10);

        if ("points".equals(type)) {
            List<User> topUsers = userRepository.findAll(pageable).getContent();
            List<LeaderboardResponse.LeaderboardItem> items = IntStream.range(0, topUsers.size())
                    .mapToObj(i -> {
                        User user = topUsers.get(i);
                        return LeaderboardResponse.LeaderboardItem.builder()
                                .rank(i + 1)
                                .user(LeaderboardResponse.LeaderboardItem.UserInfo.builder()
                                        .id(user.getId())
                                        .nickname(user.getNickname())
                                        .avatarUrl(user.getAvatarUrl())
                                        .build())
                                .value((long) user.getPoints())
                                .build();
                    })
                    .collect(Collectors.toList());

            return LeaderboardResponse.builder()
                    .items(items)
                    .build();
        } else if ("reports".equals(type)) {
            List<CommunityPatrolPoint> allPoints = pointRepository.findAll();
            Map<Long, Long> reportCountMap = allPoints.stream()
                    .collect(Collectors.groupingBy(
                            point -> point.getReporter().getId(),
                            Collectors.counting()
                    ));

            List<User> allUsers = userRepository.findAll();
            List<Object[]> userWithCounts = allUsers.stream()
                    .map(user -> new Object[] { user, reportCountMap.getOrDefault(user.getId(), 0L) })
                    .sorted((a, b) -> Long.compare((Long) b[1], (Long) a[1]))
                    .limit(10)
                    .collect(Collectors.toList());

            List<LeaderboardResponse.LeaderboardItem> items = IntStream.range(0, userWithCounts.size())
                    .mapToObj(i -> {
                        Object[] arr = userWithCounts.get(i);
                        User user = (User) arr[0];
                        Long count = (Long) arr[1];
                        return LeaderboardResponse.LeaderboardItem.builder()
                                .rank(i + 1)
                                .user(LeaderboardResponse.LeaderboardItem.UserInfo.builder()
                                        .id(user.getId())
                                        .nickname(user.getNickname())
                                        .avatarUrl(user.getAvatarUrl())
                                        .build())
                                .value(count)
                                .build();
                    })
                    .collect(Collectors.toList());

            return LeaderboardResponse.builder()
                    .items(items)
                    .build();
        } else {
            throw new IllegalArgumentException("Invalid leaderboard type: " + type);
        }
    }
}

