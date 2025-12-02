package com.yw.aedes.controller;

import com.yw.aedes.dto.request.AssignCleanerRequest;
import com.yw.aedes.dto.response.DashboardSummaryResponse;
import com.yw.aedes.dto.response.PointResponse;
import com.yw.aedes.dto.response.RoleInfoResponse;
import com.yw.aedes.entity.User;
import com.yw.aedes.enums.UserRoleEnum;
import com.yw.aedes.repository.UserRepository;
import com.yw.aedes.service.IDashboardService;
import com.yw.aedes.service.IPatrolPointService;
import com.yw.aedes.service.IUserService;
import com.yw.aedes.utils.CommonResponseUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Admin Controller
 * 管理员接口
 */
@RestController
@RequestMapping("/api/v1/admin")
@RequiredArgsConstructor
public class AdminController {

    private final IUserService userService;
    private final IPatrolPointService patrolPointService;
    private final IDashboardService dashboardService;
    private final UserRepository userRepository;

    /**
     * Get dashboard summary for admin
     * 获取管理员仪表盘数据
     */
    @GetMapping("/dashboard/summary")
    public CommonResponseUtil.CommonResponse<DashboardSummaryResponse> getDashboardSummary() {
        DashboardSummaryResponse summary = dashboardService.getSummary();
        return CommonResponseUtil.success(summary);
    }

    /**
     * Get all users (paginated)
     * 获取用户列表（分页）
     */
    @GetMapping("/users")
    public CommonResponseUtil.CommonResponse<Page<com.yw.aedes.dto.response.UserResponse>> getUsers(
            @RequestParam(defaultValue = "0") Integer page,
            @RequestParam(defaultValue = "10") Integer size) {
        Page<com.yw.aedes.dto.response.UserResponse> users = userService.getAllUsers(page, size);
        return CommonResponseUtil.success(users);
    }

    /**
     * Get user detail
     * 获取用户详情
     */
    @GetMapping("/users/{id}")
    public CommonResponseUtil.CommonResponse<com.yw.aedes.dto.response.UserResponse> getUserDetail(@PathVariable Long id) {
        com.yw.aedes.dto.response.UserResponse user = userService.getCurrentUser(id);
        return CommonResponseUtil.success(user);
    }

    /**
     * Update user (admin)
     * 更新用户信息（管理员）
     */
    @PutMapping("/users/{id}")
    public CommonResponseUtil.CommonResponse<com.yw.aedes.dto.response.UserResponse> updateUser(
            @PathVariable Long id,
            @Valid @RequestBody com.yw.aedes.dto.request.AdminUpdateUserRequest request) {
        com.yw.aedes.dto.response.UserResponse user = userService.updateUserByAdmin(id, request);
        return CommonResponseUtil.success(user);
    }

    /**
     * Get all patrol points (paginated)
     * 获取孳生地列表（分页）
     */
    @GetMapping("/points")
    public CommonResponseUtil.CommonResponse<Page<PointResponse>> getPoints(
            @RequestParam(defaultValue = "0") Integer page,
            @RequestParam(defaultValue = "10") Integer size,
            @RequestParam(required = false) String status) {
        Page<PointResponse> points = patrolPointService.getAllPoints(page, size, status);
        return CommonResponseUtil.success(points);
    }

    /**
     * Get point detail
     * 获取孳生地详情
     */
    @GetMapping("/points/{id}")
    public CommonResponseUtil.CommonResponse<PointResponse> getPointDetail(@PathVariable Long id) {
        PointResponse point = patrolPointService.getPointDetail(id);
        return CommonResponseUtil.success(point);
    }

    /**
     * Assign cleaner to point
     * 指派清理人员
     */
    @PutMapping("/points/{id}/assign")
    public CommonResponseUtil.CommonResponse<PointResponse> assignCleaner(
            @PathVariable Long id,
            @RequestBody AssignCleanerRequest request) {
        PointResponse point = patrolPointService.assignCleaner(id, request.getCleanerId());
        return CommonResponseUtil.success(point);
    }

    /**
     * Mark point as completed
     * 标记为已完成
     */
    @PutMapping("/points/{id}/complete")
    public CommonResponseUtil.CommonResponse<PointResponse> markCompleted(@PathVariable Long id) {
        PointResponse point = patrolPointService.markCompleted(id);
        return CommonResponseUtil.success(point);
    }

    /**
     * Delete user
     * 删除用户
     */
    @DeleteMapping("/users/{id}")
    public CommonResponseUtil.CommonResponse<Void> deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        return CommonResponseUtil.success(null);
    }

    /**
     * Deduct user points (for fraud detection)
     * 扣除用户积分（用于作弊检测）
     */
    @PutMapping("/users/{id}/points/deduct")
    public CommonResponseUtil.CommonResponse<com.yw.aedes.dto.response.UserResponse> deductPoints(
            @PathVariable Long id,
            @RequestBody com.yw.aedes.dto.request.DeductPointsRequest request) {
        com.yw.aedes.dto.response.UserResponse user = userService.deductPoints(id, request.getPoints());
        return CommonResponseUtil.success(user);
    }

    /**
     * Get all roles with statistics
     * 获取所有角色信息及统计
     */
    @GetMapping("/roles")
    public CommonResponseUtil.CommonResponse<List<RoleInfoResponse>> getRoles() {
        List<RoleInfoResponse> roles = Arrays.stream(UserRoleEnum.values())
                .map(role -> {
                    // 统计每个角色的用户数量
                    long userCount = userRepository.countByRole(role);
                    
                    // 定义每个角色的权限
                    String[] permissions = getRolePermissions(role);
                    
                    // 获取角色的中文名称
                    String name = getRoleName(role);
                    
                    return RoleInfoResponse.builder()
                            .code(role.getCode())
                            .name(name)
                            .description(role.getDescription())
                            .userCount((int) userCount)
                            .permissions(permissions)
                            .build();
                })
                .collect(Collectors.toList());
        
        return CommonResponseUtil.success(roles);
    }

    /**
     * Get role permissions
     * 获取角色权限
     */
    private String[] getRolePermissions(UserRoleEnum role) {
        switch (role) {
            case ADMIN:
                return new String[]{
                    "用户管理", "孳生地管理", "积分配置", "数据统计",
                    "查看所有数据", "编辑所有数据", "删除数据", "系统配置"
                };
            case CLEANER:
                return new String[]{
                    "查看孳生地", "处理孳生地", "查看任务", "完成任务"
                };
            case USER:
            default:
                return new String[]{
                    "上报孳生地", "查看任务", "完成任务", "查看积分", "查看成就"
                };
        }
    }

    /**
     * Get role Chinese name
     * 获取角色中文名称
     */
    private String getRoleName(UserRoleEnum role) {
        switch (role) {
            case ADMIN:
                return "管理员";
            case CLEANER:
                return "清洁员";
            case USER:
            default:
                return "普通用户";
        }
    }
}

