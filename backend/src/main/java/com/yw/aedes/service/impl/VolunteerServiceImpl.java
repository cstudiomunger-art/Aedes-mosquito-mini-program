package com.yw.aedes.service.impl;

import com.yw.aedes.entity.Volunteer;
import com.yw.aedes.entity.VolunteerActivity;
import com.yw.aedes.entity.VolunteerParticipation;
import com.yw.aedes.repository.VolunteerActivityRepository;
import com.yw.aedes.repository.VolunteerParticipationRepository;
import com.yw.aedes.repository.VolunteerRepository;
import com.yw.aedes.service.IVolunteerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import javax.persistence.criteria.Predicate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class VolunteerServiceImpl implements IVolunteerService {

    @Autowired
    private VolunteerRepository volunteerRepository;

    @Autowired
    private VolunteerActivityRepository activityRepository;

    @Autowired
    private VolunteerParticipationRepository participationRepository;

    @Override
    @Transactional
    public Volunteer registerVolunteer(Long userId) {
        if (volunteerRepository.existsByUserId(userId)) {
            throw new RuntimeException("您已经是志愿者了");
        }
        
        Volunteer volunteer = new Volunteer();
        volunteer.setUserId(userId);
        volunteer.setStatus("active");
        return volunteerRepository.save(volunteer);
    }

    @Override
    public Volunteer getVolunteerByUserId(Long userId) {
        return volunteerRepository.findByUserId(userId).orElse(null);
    }

    @Override
    public boolean isVolunteer(Long userId) {
        return volunteerRepository.existsByUserId(userId);
    }

    @Override
    public Page<VolunteerActivity> getActivities(String keyword, String status, Pageable pageable) {
        Specification<VolunteerActivity> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();
            
            if (StringUtils.hasText(keyword)) {
                predicates.add(cb.like(root.get("title"), "%" + keyword + "%"));
            }
            
            if (StringUtils.hasText(status)) {
                predicates.add(cb.equal(root.get("status"), status));
            }
            
            return cb.and(predicates.toArray(new Predicate[0]));
        };
        
        return activityRepository.findAll(spec, pageable);
    }

    @Override
    public VolunteerActivity getActivity(Long id) {
        return activityRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("活动不存在"));
    }

    @Override
    public VolunteerActivity createActivity(VolunteerActivity activity) {
        if (activity.getStatus() == null) {
            activity.setStatus("recruiting");
        }
        if (activity.getCurrentParticipants() == null) {
            activity.setCurrentParticipants(0);
        }
        return activityRepository.save(activity);
    }

    @Override
    public VolunteerActivity updateActivity(Long id, VolunteerActivity activity) {
        VolunteerActivity existing = activityRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("活动不存在"));
        
        existing.setTitle(activity.getTitle());
        existing.setDescription(activity.getDescription());
        existing.setLocation(activity.getLocation());
        existing.setStartTime(activity.getStartTime());
        existing.setEndTime(activity.getEndTime());
        existing.setMaxParticipants(activity.getMaxParticipants());
        existing.setServiceHours(activity.getServiceHours());
        existing.setCoverImage(activity.getCoverImage());
        
        if (activity.getStatus() != null) {
            existing.setStatus(activity.getStatus());
        }
        
        return activityRepository.save(existing);
    }

    @Override
    public void deleteActivity(Long id) {
        activityRepository.deleteById(id);
    }

    @Override
    @Transactional
    public VolunteerParticipation joinActivity(Long activityId, Long userId) {
        // 检查是否为志愿者
        Volunteer volunteer = volunteerRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("请先注册成为志愿者"));
        
        // 检查活动
        VolunteerActivity activity = activityRepository.findById(activityId)
                .orElseThrow(() -> new RuntimeException("活动不存在"));
        
        // 检查是否已参与
        participationRepository.findByActivityIdAndVolunteerId(activityId, volunteer.getId())
                .ifPresent(p -> {
                    throw new RuntimeException("您已经参加过该活动");
                });
        
        // 检查是否满员
        if (activity.getCurrentParticipants() >= activity.getMaxParticipants()) {
            throw new RuntimeException("活动名额已满");
        }
        
        // 创建参与记录
        VolunteerParticipation participation = new VolunteerParticipation();
        participation.setActivityId(activityId);
        participation.setVolunteerId(volunteer.getId());
        participation.setStatus("registered");
        participation = participationRepository.save(participation);
        
        // 更新活动参与人数
        activity.setCurrentParticipants(activity.getCurrentParticipants() + 1);
        activityRepository.save(activity);
        
        // 更新志愿者活动计数
        volunteer.setActivityCount(volunteer.getActivityCount() + 1);
        volunteerRepository.save(volunteer);
        
        return participation;
    }

    @Override
    @Transactional
    public void cancelParticipation(Long participationId, Long userId) {
        VolunteerParticipation participation = participationRepository.findById(participationId)
                .orElseThrow(() -> new RuntimeException("参与记录不存在"));
        
        Volunteer volunteer = volunteerRepository.findById(participation.getVolunteerId())
                .orElseThrow(() -> new RuntimeException("志愿者不存在"));
        
        if (!volunteer.getUserId().equals(userId)) {
            throw new RuntimeException("无权取消此参与");
        }
        
        if (!"registered".equals(participation.getStatus())) {
            throw new RuntimeException("该参与已被取消或已完成");
        }
        
        participation.setStatus("cancelled");
        participationRepository.save(participation);
        
        // 更新活动参与人数
        VolunteerActivity activity = activityRepository.findById(participation.getActivityId())
                .orElseThrow(() -> new RuntimeException("活动不存在"));
        activity.setCurrentParticipants(Math.max(0, activity.getCurrentParticipants() - 1));
        activityRepository.save(activity);
        
        // 更新志愿者活动计数
        volunteer.setActivityCount(Math.max(0, volunteer.getActivityCount() - 1));
        volunteerRepository.save(volunteer);
    }

    @Override
    public List<VolunteerParticipation> getVolunteerParticipations(Long userId) {
        Volunteer volunteer = volunteerRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("您还不是志愿者"));
        return participationRepository.findByVolunteerId(volunteer.getId());
    }

    @Override
    public VolunteerParticipation getParticipation(Long activityId, Long userId) {
        Volunteer volunteer = volunteerRepository.findByUserId(userId).orElse(null);
        if (volunteer == null) {
            return null;
        }
        return participationRepository.findByActivityIdAndVolunteerId(activityId, volunteer.getId()).orElse(null);
    }
}
