package com.yw.aedes.service;

import com.yw.aedes.entity.Event;
import com.yw.aedes.entity.EventRegistration;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface IEventService {
    Page<Event> getEvents(String keyword, String status, String category, Pageable pageable);
    Event getEvent(Long id);
    Event createEvent(Event event);
    Event updateEvent(Long id, Event event);
    void deleteEvent(Long id);
    
    // 报名相关
    EventRegistration registerEvent(Long eventId, Long userId);
    void cancelRegistration(Long registrationId, Long userId);
    List<EventRegistration> getUserRegistrations(Long userId);
    EventRegistration getRegistration(Long eventId, Long userId);
}
