package com.yw.aedes.service;

import com.yw.aedes.entity.Volunteer;
import com.yw.aedes.entity.VolunteerActivity;
import com.yw.aedes.entity.VolunteerParticipation;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface IVolunteerService {
    // 志愿者管理
    Volunteer registerVolunteer(Long userId);
    Volunteer getVolunteerByUserId(Long userId);
    boolean isVolunteer(Long userId);
    
    // 志愿活动管理
    Page<VolunteerActivity> getActivities(String keyword, String status, Pageable pageable);
    VolunteerActivity getActivity(Long id);
    VolunteerActivity createActivity(VolunteerActivity activity);
    VolunteerActivity updateActivity(Long id, VolunteerActivity activity);
    void deleteActivity(Long id);
    
    // 参与管理
    VolunteerParticipation joinActivity(Long activityId, Long userId);
    void cancelParticipation(Long participationId, Long userId);
    List<VolunteerParticipation> getVolunteerParticipations(Long userId);
    VolunteerParticipation getParticipation(Long activityId, Long userId);
}
