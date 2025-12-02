package com.yw.aedes.service.impl;

import com.yw.aedes.entity.Achievement;
import com.yw.aedes.repository.AchievementRepository;
import com.yw.aedes.service.IAchievementService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AchievementServiceImpl implements IAchievementService {
    private final AchievementRepository achievementRepository;
    
    @Override
    public Page<Achievement> getAllAchievements(Pageable pageable) {
        return achievementRepository.findAll(pageable);
    }
    
    @Override
    public Page<Achievement> getActiveAchievements(Pageable pageable) {
        return achievementRepository.findByStatusOrderBySortOrderAsc("active", pageable);
    }
    
    @Override
    public List<Achievement> getAllActiveAchievements() {
        return achievementRepository.findByStatusOrderBySortOrderAsc("active");
    }
    
    @Override
    public Page<Achievement> searchAchievements(String keyword, Pageable pageable) {
        return achievementRepository.findByNameContainingIgnoreCaseOrderBySortOrderAsc(keyword, pageable);
    }
    
    @Override
    public Achievement getAchievementById(Long id) {
        return achievementRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Achievement not found with id: " + id));
    }
    
    @Override
    public Achievement createAchievement(Achievement achievement) {
        return achievementRepository.save(achievement);
    }
    
    @Override
    public Achievement updateAchievement(Long id, Achievement achievement) {
        Achievement existing = getAchievementById(id);
        existing.setName(achievement.getName());
        existing.setIcon(achievement.getIcon());
        existing.setDescription(achievement.getDescription());
        existing.setUnlockCondition(achievement.getUnlockCondition());
        existing.setPoints(achievement.getPoints());
        existing.setStatus(achievement.getStatus());
        existing.setSortOrder(achievement.getSortOrder());
        return achievementRepository.save(existing);
    }
    
    @Override
    public void deleteAchievement(Long id) {
        achievementRepository.deleteById(id);
    }
}
