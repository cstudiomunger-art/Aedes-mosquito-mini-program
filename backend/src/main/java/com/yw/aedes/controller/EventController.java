package com.yw.aedes.controller;

import com.yw.aedes.entity.Event;
import com.yw.aedes.entity.EventRegistration;
import com.yw.aedes.service.IEventService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/events")
public class EventController {

    @Autowired
    private IEventService eventService;

    @GetMapping
    public ResponseEntity<Page<Event>> getEvents(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String category,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize) {
        
        PageRequest pageRequest = PageRequest.of(page - 1, pageSize, Sort.by("startTime").descending());
        return ResponseEntity.ok(eventService.getEvents(keyword, status, category, pageRequest));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Event> getEvent(@PathVariable Long id) {
        return ResponseEntity.ok(eventService.getEvent(id));
    }

    @PostMapping
    public ResponseEntity<Event> createEvent(@RequestBody Event event) {
        return ResponseEntity.ok(eventService.createEvent(event));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Event> updateEvent(@PathVariable Long id, @RequestBody Event event) {
        return ResponseEntity.ok(eventService.updateEvent(id, event));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEvent(@PathVariable Long id) {
        eventService.deleteEvent(id);
        return ResponseEntity.ok().build();
    }

    // 报名相关接口
    @PostMapping("/{eventId}/register")
    public ResponseEntity<EventRegistration> registerEvent(
            @PathVariable Long eventId,
            @RequestBody Map<String, Long> request) {
        Long userId = request.get("userId");
        return ResponseEntity.ok(eventService.registerEvent(eventId, userId));
    }

    @PostMapping("/registrations/{registrationId}/cancel")
    public ResponseEntity<Void> cancelRegistration(
            @PathVariable Long registrationId,
            @RequestBody Map<String, Long> request) {
        Long userId = request.get("userId");
        eventService.cancelRegistration(registrationId, userId);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/users/{userId}/registrations")
    public ResponseEntity<List<EventRegistration>> getUserRegistrations(@PathVariable Long userId) {
        return ResponseEntity.ok(eventService.getUserRegistrations(userId));
    }

    @GetMapping("/{eventId}/registration")
    public ResponseEntity<EventRegistration> getRegistration(
            @PathVariable Long eventId,
            @RequestParam Long userId) {
        EventRegistration registration = eventService.getRegistration(eventId, userId);
        if (registration == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(registration);
    }
}
