package com.yw.aedes.repository;

import com.yw.aedes.entity.Achievement;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Achievement Repository
 */
@Repository
public interface AchievementRepository extends JpaRepository<Achievement, Long> {
    Page<Achievement> findByStatusOrderBySortOrderAsc(String status, Pageable pageable);
    
    List<Achievement> findByStatusOrderBySortOrderAsc(String status);
    
    Page<Achievement> findByNameContainingIgnoreCaseOrderBySortOrderAsc(String name, Pageable pageable);
}
