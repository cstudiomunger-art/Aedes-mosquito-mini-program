package com.yw.aedes.repository;

import com.yw.aedes.entity.SopTask;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * SOP Task Repository
 */
@Repository
public interface SopTaskRepository extends JpaRepository<SopTask, Integer> {
    List<SopTask> findAllByOrderByIdAsc();
}

