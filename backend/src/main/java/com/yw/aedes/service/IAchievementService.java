package com.yw.aedes.service;

import com.yw.aedes.entity.Achievement;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface IAchievementService {
    Page<Achievement> getAllAchievements(Pageable pageable);
    
    Page<Achievement> getActiveAchievements(Pageable pageable);
    
    List<Achievement> getAllActiveAchievements();
    
    Page<Achievement> searchAchievements(String keyword, Pageable pageable);
    
    Achievement getAchievementById(Long id);
    
    Achievement createAchievement(Achievement achievement);
    
    Achievement updateAchievement(Long id, Achievement achievement);
    
    void deleteAchievement(Long id);
}
