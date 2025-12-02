package com.yw.aedes.repository;

import com.yw.aedes.entity.PointsConfig;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Points Config Repository
 */
@Repository
public interface PointsConfigRepository extends JpaRepository<PointsConfig, Long> {
    Optional<PointsConfig> findByConfigKey(String configKey);
}

