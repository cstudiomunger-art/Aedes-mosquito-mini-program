package com.yw.aedes.entity;

import lombok.Data;
import org.hibernate.annotations.CreationTimestamp;

import javax.persistence.*;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "volunteer")
public class Volunteer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false, unique = true)
    private Long userId;

    @Column(nullable = false)
    private String status; // active, inactive

    @Column(name = "register_time")
    @CreationTimestamp
    private LocalDateTime registerTime;

    @Column(name = "total_hours")
    private Integer totalHours = 0;

    @Column(name = "activity_count")
    private Integer activityCount = 0;

    private String remark;
}
