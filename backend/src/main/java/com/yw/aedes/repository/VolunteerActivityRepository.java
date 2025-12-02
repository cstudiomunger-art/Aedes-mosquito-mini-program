package com.yw.aedes.repository;

import com.yw.aedes.entity.VolunteerActivity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

@Repository
public interface VolunteerActivityRepository extends JpaRepository<VolunteerActivity, Long>, JpaSpecificationExecutor<VolunteerActivity> {
}
