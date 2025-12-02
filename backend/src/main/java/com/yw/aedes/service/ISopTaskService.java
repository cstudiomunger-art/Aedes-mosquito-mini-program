package com.yw.aedes.service;

import com.yw.aedes.dto.request.SopTaskLogRequest;
import com.yw.aedes.dto.response.SopTaskExecuteResponse;
import com.yw.aedes.dto.response.SopTaskLogResponse;
import com.yw.aedes.dto.response.SopTaskResponse;

import java.util.List;

/**
 * SOP Task Service Interface
 */
public interface ISopTaskService {
    List<SopTaskResponse> getAllTasks(Long userId);
    SopTaskExecuteResponse executeTask(Long userId, SopTaskLogRequest request);
    List<SopTaskLogResponse> getTodayLogs(Long userId);
}

