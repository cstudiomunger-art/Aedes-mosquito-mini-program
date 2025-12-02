package com.yw.aedes.repository;

import com.yw.aedes.entity.VolunteerParticipation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface VolunteerParticipationRepository extends JpaRepository<VolunteerParticipation, Long> {
    List<VolunteerParticipation> findByVolunteerId(Long volunteerId);
    List<VolunteerParticipation> findByActivityId(Long activityId);
    Optional<VolunteerParticipation> findByActivityIdAndVolunteerId(Long activityId, Long volunteerId);
}
