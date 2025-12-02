package com.yw.aedes.service.impl;

import com.yw.aedes.entity.Event;
import com.yw.aedes.entity.EventRegistration;
import com.yw.aedes.repository.EventRegistrationRepository;
import com.yw.aedes.repository.EventRepository;
import com.yw.aedes.service.IEventService;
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
public class EventServiceImpl implements IEventService {

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private EventRegistrationRepository registrationRepository;

    @Override
    public Page<Event> getEvents(String keyword, String status, String category, Pageable pageable) {
        Specification<Event> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();
            
            if (StringUtils.hasText(keyword)) {
                predicates.add(cb.like(root.get("title"), "%" + keyword + "%"));
            }
            
            if (StringUtils.hasText(status)) {
                predicates.add(cb.equal(root.get("status"), status));
            }
            
            if (StringUtils.hasText(category)) {
                predicates.add(cb.equal(root.get("category"), category));
            }
            
            return cb.and(predicates.toArray(new Predicate[0]));
        };
        
        return eventRepository.findAll(spec, pageable);
    }

    @Override
    public Event getEvent(Long id) {
        return eventRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("活动不存在"));
    }

    @Override
    public Event createEvent(Event event) {
        if (event.getStatus() == null) {
            event.setStatus("recruiting");
        }
        if (event.getCurrentParticipants() == null) {
            event.setCurrentParticipants(0);
        }
        return eventRepository.save(event);
    }

    @Override
    public Event updateEvent(Long id, Event event) {
        Event existing = eventRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("活动不存在"));
        
        existing.setTitle(event.getTitle());
        existing.setDescription(event.getDescription());
        existing.setSubtitle(event.getSubtitle());
        existing.setCoverImage(event.getCoverImage());
        existing.setLocation(event.getLocation());
        existing.setStartTime(event.getStartTime());
        existing.setEndTime(event.getEndTime());
        existing.setMaxParticipants(event.getMaxParticipants());
        existing.setCategory(event.getCategory());
        existing.setFee(event.getFee());
        existing.setContent(event.getContent());
        existing.setNotes(event.getNotes());
        
        if (event.getStatus() != null) {
            existing.setStatus(event.getStatus());
        }
        
        return eventRepository.save(existing);
    }

    @Override
    public void deleteEvent(Long id) {
        eventRepository.deleteById(id);
    }

    @Override
    @Transactional
    public EventRegistration registerEvent(Long eventId, Long userId) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("活动不存在"));
        
        // 检查是否已报名
        registrationRepository.findByEventIdAndUserId(eventId, userId)
                .ifPresent(r -> {
                    throw new RuntimeException("您已经报名过该活动");
                });
        
        // 检查是否满员
        if (event.getCurrentParticipants() >= event.getMaxParticipants()) {
            throw new RuntimeException("活动名额已满");
        }
        
        // 创建报名记录
        EventRegistration registration = new EventRegistration();
        registration.setEventId(eventId);
        registration.setUserId(userId);
        registration.setStatus("registered");
        registration = registrationRepository.save(registration);
        
        // 更新活动参与人数
        event.setCurrentParticipants(event.getCurrentParticipants() + 1);
        eventRepository.save(event);
        
        return registration;
    }

    @Override
    @Transactional
    public void cancelRegistration(Long registrationId, Long userId) {
        EventRegistration registration = registrationRepository.findById(registrationId)
                .orElseThrow(() -> new RuntimeException("报名记录不存在"));
        
        if (!registration.getUserId().equals(userId)) {
            throw new RuntimeException("无权取消此报名");
        }
        
        if (!"registered".equals(registration.getStatus())) {
            throw new RuntimeException("该报名已被取消或已完成");
        }
        
        registration.setStatus("cancelled");
        registration.setCancelTime(LocalDateTime.now());
        registrationRepository.save(registration);
        
        // 更新活动参与人数
        Event event = eventRepository.findById(registration.getEventId())
                .orElseThrow(() -> new RuntimeException("活动不存在"));
        event.setCurrentParticipants(Math.max(0, event.getCurrentParticipants() - 1));
        eventRepository.save(event);
    }

    @Override
    public List<EventRegistration> getUserRegistrations(Long userId) {
        return registrationRepository.findByUserId(userId);
    }

    @Override
    public EventRegistration getRegistration(Long eventId, Long userId) {
        return registrationRepository.findByEventIdAndUserId(eventId, userId).orElse(null);
    }
}
