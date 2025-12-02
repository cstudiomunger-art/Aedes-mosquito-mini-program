package com.yw.aedes.entity;

import lombok.Data;
import org.hibernate.annotations.CreationTimestamp;

import javax.persistence.*;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "volunteer_participation")
public class VolunteerParticipation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "activity_id", nullable = false)
    private Long activityId;

    @Column(name = "volunteer_id", nullable = false)
    private Long volunteerId;

    @Column(nullable = false)
    private String status; // registered, participated, cancelled

    @Column(name = "join_time")
    @CreationTimestamp
    private LocalDateTime joinTime;

    @Column(name = "finish_time")
    private LocalDateTime finishTime;

    @Column(name = "actual_hours")
    private Integer actualHours; // 实际服务时长

    private String feedback; // 反馈意见
}
