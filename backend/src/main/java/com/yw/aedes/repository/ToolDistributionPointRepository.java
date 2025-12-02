package com.yw.aedes.repository;

import com.yw.aedes.entity.ToolDistributionPoint;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Tool Distribution Point Repository
 */
@Repository
public interface ToolDistributionPointRepository extends JpaRepository<ToolDistributionPoint, Long> {
}

