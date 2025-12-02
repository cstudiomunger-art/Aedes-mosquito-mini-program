package com.yw.aedes.controller;

import com.yw.aedes.dto.request.SopTaskLogRequest;
import com.yw.aedes.dto.response.SopTaskExecuteResponse;
import com.yw.aedes.dto.response.SopTaskLogResponse;
import com.yw.aedes.dto.response.SopTaskResponse;
import com.yw.aedes.entity.User;
import com.yw.aedes.service.ISopTaskService;
import com.yw.aedes.utils.CommonResponseUtil;
import javax.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * SOP Task Controller
 * 
 * @author yw
 */
@RestController
@RequestMapping("/api/v1/sop-tasks")
@RequiredArgsConstructor
public class SopTaskController {

    private final ISopTaskService sopTaskService;

    /**
     * Get all tasks
     */
    @GetMapping
    public CommonResponseUtil.CommonResponse<List<SopTaskResponse>> getAllTasks(
            Authentication authentication) {
        Long userId = null;
        if (authentication != null && authentication.getPrincipal() != null) {
            User user = (User) authentication.getPrincipal();
            userId = user.getId();
        }
        List<SopTaskResponse> tasks = sopTaskService.getAllTasks(userId);
        return CommonResponseUtil.success(tasks);
    }

    /**
     * Execute task
     */
    @PostMapping("/logs")
    public CommonResponseUtil.CommonResponse<SopTaskExecuteResponse> executeTask(
            Authentication authentication,
            @Valid @RequestBody SopTaskLogRequest request) {
        User user = (User) authentication.getPrincipal();
        SopTaskExecuteResponse response = sopTaskService.executeTask(user.getId(), request);
        return CommonResponseUtil.success(response);
    }

    /**
     * Get today logs
     */
    @GetMapping("/logs/today")
    public CommonResponseUtil.CommonResponse<List<SopTaskLogResponse>> getTodayLogs(
            Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        List<SopTaskLogResponse> logs = sopTaskService.getTodayLogs(user.getId());
        return CommonResponseUtil.success(logs);
    }
}

