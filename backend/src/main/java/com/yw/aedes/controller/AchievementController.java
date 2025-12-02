package com.yw.aedes.controller;

import com.yw.aedes.entity.Achievement;
import com.yw.aedes.service.IAchievementService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/achievements")
@RequiredArgsConstructor
public class AchievementController {
    private final IAchievementService achievementService;
    
    @GetMapping
    public ResponseEntity<Page<Achievement>> getAllAchievements(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String status
    ) {
        PageRequest pageRequest = PageRequest.of(page, size, Sort.by("sortOrder").ascending());
        Page<Achievement> achievements;
        
        if (keyword != null && !keyword.isEmpty()) {
            achievements = achievementService.searchAchievements(keyword, pageRequest);
        } else if ("active".equals(status)) {
            achievements = achievementService.getActiveAchievements(pageRequest);
        } else {
            achievements = achievementService.getAllAchievements(pageRequest);
        }
        
        return ResponseEntity.ok(achievements);
    }
    
    @GetMapping("/active")
    public ResponseEntity<List<Achievement>> getAllActiveAchievements() {
        return ResponseEntity.ok(achievementService.getAllActiveAchievements());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Achievement> getAchievementById(@PathVariable Long id) {
        return ResponseEntity.ok(achievementService.getAchievementById(id));
    }
    
    @PostMapping
    public ResponseEntity<Achievement> createAchievement(@RequestBody Achievement achievement) {
        return ResponseEntity.ok(achievementService.createAchievement(achievement));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Achievement> updateAchievement(
            @PathVariable Long id,
            @RequestBody Achievement achievement
    ) {
        return ResponseEntity.ok(achievementService.updateAchievement(id, achievement));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAchievement(@PathVariable Long id) {
        achievementService.deleteAchievement(id);
        return ResponseEntity.ok().build();
    }
}
