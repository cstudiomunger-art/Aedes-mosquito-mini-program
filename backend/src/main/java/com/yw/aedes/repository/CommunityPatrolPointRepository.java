package com.yw.aedes.repository;

import com.yw.aedes.entity.CommunityPatrolPoint;
import com.yw.aedes.enums.PointStatusEnum;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

/**
 * Community Patrol Point Repository
 */
@Repository
public interface CommunityPatrolPointRepository extends JpaRepository<CommunityPatrolPoint, Long> {
    Page<CommunityPatrolPoint> findByReporterId(Long reporterId, Pageable pageable);
    
    @Query("SELECT p FROM CommunityPatrolPoint p WHERE p.latitude BETWEEN :minLat AND :maxLat " +
           "AND p.longitude BETWEEN :minLng AND :maxLng")
    List<CommunityPatrolPoint> findNearbyPoints(
            @Param("minLat") BigDecimal minLat,
            @Param("maxLat") BigDecimal maxLat,
            @Param("minLng") BigDecimal minLng,
            @Param("maxLng") BigDecimal maxLng
    );
    
    Page<CommunityPatrolPoint> findByCleanerId(Long cleanerId, Pageable pageable);
    
    Page<CommunityPatrolPoint> findByStatus(PointStatusEnum status, Pageable pageable);
    
    @Query("SELECT COUNT(p) FROM CommunityPatrolPoint p WHERE DATE(p.cleanedAt) = CURRENT_DATE")
    Long countCleanedToday();
    
    void deleteByReporterId(Long reporterId);
    
    void deleteByCleanerId(Long cleanerId);
}

