package com.yw.aedes.service.impl;

import com.yw.aedes.consts.ErrorCode;
import com.yw.aedes.dto.request.SopTaskLogRequest;
import com.yw.aedes.dto.response.SopTaskExecuteResponse;
import com.yw.aedes.dto.response.SopTaskLogResponse;
import com.yw.aedes.dto.response.SopTaskResponse;
import com.yw.aedes.entity.SopTask;
import com.yw.aedes.entity.SopTaskLog;
import com.yw.aedes.entity.User;
import com.yw.aedes.enums.SopTaskActionEnum;
import com.yw.aedes.exception.BusinessException;
import com.yw.aedes.repository.SopTaskLogRepository;
import com.yw.aedes.repository.SopTaskRepository;
import com.yw.aedes.repository.UserRepository;
import com.yw.aedes.service.IPointsConfigService;
import com.yw.aedes.service.ISopTaskService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * SOP Task Service Implementation
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class SopTaskServiceImpl implements ISopTaskService {

    private final SopTaskRepository taskRepository;
    private final SopTaskLogRepository logRepository;
    private final UserRepository userRepository;
    private final IPointsConfigService pointsConfigService;

    @Override
    public List<SopTaskResponse> getAllTasks(Long userId) {
        List<SopTask> tasks = taskRepository.findAllByOrderByIdAsc();

        return tasks.stream()
                .map(task -> {
                    boolean isCompletedToday = false;
                    if (userId != null) {
                        isCompletedToday = logRepository.existsByUserIdAndTaskIdToday(userId, task.getId());
                    }

                    return SopTaskResponse.builder()
                            .id(task.getId())
                            .area(task.getArea())
                            .title(task.getTitle())
                            .description(task.getDescription())
                            .pointsReward(task.getPointsReward())
                            .isCompletedToday(isCompletedToday)
                            .build();
                })
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public SopTaskExecuteResponse executeTask(Long userId, SopTaskLogRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new BusinessException(ErrorCode.USER_NOT_FOUND, "User not found"));

        SopTask task = taskRepository.findById(request.getSopTaskId())
                .orElseThrow(() -> new BusinessException(ErrorCode.TASK_NOT_FOUND, "Task not found"));

        SopTaskActionEnum actionEnum;
        try {
            actionEnum = SopTaskActionEnum.fromCode(request.getAction());
        } catch (IllegalArgumentException e) {
            throw new BusinessException(ErrorCode.PARAM_VALIDATION_FAILED, "Invalid action");
        }

        SopTaskLog log = SopTaskLog.builder()
                .user(user)
                .sopTask(task)
                .action(actionEnum.getCode())
                .arPhotoUrl(request.getArPhotoUrl())
                .build();

        log = logRepository.save(log);

        // 从配置中读取SOP任务奖励积分，如果配置不存在则使用任务本身的积分
        int taskReward = pointsConfigService.getConfigValue("sop_task_points_reward", task.getPointsReward());

        user.setPoints(user.getPoints() + taskReward);
        userRepository.save(user);

        return SopTaskExecuteResponse.builder()
                .logId(log.getId())
                .pointsEarned(taskReward)
                .build();
    }

    @Override
    public List<SopTaskLogResponse> getTodayLogs(Long userId) {
        List<SopTaskLog> logs = logRepository.findTodayLogsByUserId(userId);

        return logs.stream()
                .map(log -> SopTaskLogResponse.builder()
                        .id(log.getId())
                        .sopTaskId(log.getSopTask().getId())
                        .sopTaskTitle(log.getSopTask().getTitle())
                        .action(log.getAction())
                        .arPhotoUrl(log.getArPhotoUrl())
                        .createdAt(log.getCreatedAt())
                        .build())
                .collect(Collectors.toList());
    }
}

