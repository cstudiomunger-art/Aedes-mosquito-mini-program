package com.yw.aedes.controller;

import com.yw.aedes.entity.Volunteer;
import com.yw.aedes.entity.VolunteerActivity;
import com.yw.aedes.entity.VolunteerParticipation;
import com.yw.aedes.service.IVolunteerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/volunteers")
public class VolunteerController {

    @Autowired
    private IVolunteerService volunteerService;

    // 志愿者注册
    @PostMapping("/register")
    public ResponseEntity<Volunteer> registerVolunteer(@RequestBody Map<String, Long> request) {
        Long userId = request.get("userId");
        return ResponseEntity.ok(volunteerService.registerVolunteer(userId));
    }

    // 获取志愿者信息
    @GetMapping("/user/{userId}")
    public ResponseEntity<Volunteer> getVolunteerByUserId(@PathVariable Long userId) {
        Volunteer volunteer = volunteerService.getVolunteerByUserId(userId);
        if (volunteer == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(volunteer);
    }

    // 检查是否为志愿者
    @GetMapping("/check/{userId}")
    public ResponseEntity<Map<String, Boolean>> checkVolunteer(@PathVariable Long userId) {
        boolean isVolunteer = volunteerService.isVolunteer(userId);
        return ResponseEntity.ok(java.util.Collections.singletonMap("isVolunteer", isVolunteer));
    }

    // 志愿活动列表
    @GetMapping("/activities")
    public ResponseEntity<Page<VolunteerActivity>> getActivities(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String status,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize) {
        
        PageRequest pageRequest = PageRequest.of(page - 1, pageSize, Sort.by("startTime").descending());
        return ResponseEntity.ok(volunteerService.getActivities(keyword, status, pageRequest));
    }

    // 活动详情
    @GetMapping("/activities/{id}")
    public ResponseEntity<VolunteerActivity> getActivity(@PathVariable Long id) {
        return ResponseEntity.ok(volunteerService.getActivity(id));
    }

    // 创建活动（管理员）
    @PostMapping("/activities")
    public ResponseEntity<VolunteerActivity> createActivity(@RequestBody VolunteerActivity activity) {
        return ResponseEntity.ok(volunteerService.createActivity(activity));
    }

    // 更新活动（管理员）
    @PutMapping("/activities/{id}")
    public ResponseEntity<VolunteerActivity> updateActivity(
            @PathVariable Long id,
            @RequestBody VolunteerActivity activity) {
        return ResponseEntity.ok(volunteerService.updateActivity(id, activity));
    }

    // 删除活动（管理员）
    @DeleteMapping("/activities/{id}")
    public ResponseEntity<Void> deleteActivity(@PathVariable Long id) {
        volunteerService.deleteActivity(id);
        return ResponseEntity.ok().build();
    }

    // 参加活动
    @PostMapping("/activities/{activityId}/join")
    public ResponseEntity<VolunteerParticipation> joinActivity(
            @PathVariable Long activityId,
            @RequestBody Map<String, Long> request) {
        Long userId = request.get("userId");
        return ResponseEntity.ok(volunteerService.joinActivity(activityId, userId));
    }

    // 取消参与
    @PostMapping("/participations/{participationId}/cancel")
    public ResponseEntity<Void> cancelParticipation(
            @PathVariable Long participationId,
            @RequestBody Map<String, Long> request) {
        Long userId = request.get("userId");
        volunteerService.cancelParticipation(participationId, userId);
        return ResponseEntity.ok().build();
    }

    // 我的志愿活动
    @GetMapping("/users/{userId}/participations")
    public ResponseEntity<List<VolunteerParticipation>> getUserParticipations(@PathVariable Long userId) {
        return ResponseEntity.ok(volunteerService.getVolunteerParticipations(userId));
    }

    // 检查参与状态
    @GetMapping("/activities/{activityId}/participation")
    public ResponseEntity<VolunteerParticipation> getParticipation(
            @PathVariable Long activityId,
            @RequestParam Long userId) {
        VolunteerParticipation participation = volunteerService.getParticipation(activityId, userId);
        if (participation == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(participation);
    }
}
