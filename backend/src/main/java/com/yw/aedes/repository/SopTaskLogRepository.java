package com.yw.aedes.repository;

import com.yw.aedes.entity.SopTaskLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

/**
 * SOP Task Log Repository
 */
@Repository
public interface SopTaskLogRepository extends JpaRepository<SopTaskLog, Long> {
    @Query("SELECT l FROM SopTaskLog l WHERE l.user.id = :userId " +
           "AND DATE(l.createdAt) = CURRENT_DATE")
    List<SopTaskLog> findTodayLogsByUserId(@Param("userId") Long userId);
    
    @Query("SELECT COUNT(l) > 0 FROM SopTaskLog l WHERE l.user.id = :userId " +
           "AND l.sopTask.id = :taskId AND DATE(l.createdAt) = CURRENT_DATE")
    boolean existsByUserIdAndTaskIdToday(@Param("userId") Long userId, @Param("taskId") Integer taskId);
    
    @Query("SELECT l FROM SopTaskLog l WHERE l.user.id = :userId " +
           "AND l.sopTask.id = :taskId AND DATE(l.createdAt) = :date")
    List<SopTaskLog> findByUserIdAndTaskIdAndDate(
            @Param("userId") Long userId,
            @Param("taskId") Integer taskId,
            @Param("date") LocalDate date
    );
    
    void deleteByUserId(Long userId);
}

