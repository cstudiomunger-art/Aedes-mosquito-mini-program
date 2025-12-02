package com.yw.aedes.entity;

import lombok.Data;
import org.hibernate.annotations.CreationTimestamp;

import javax.persistence.*;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "event_registration")
public class EventRegistration {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "event_id", nullable = false)
    private Long eventId;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(nullable = false)
    private String status; // registered, cancelled, completed

    @Column(name = "register_time")
    @CreationTimestamp
    private LocalDateTime registerTime;

    @Column(name = "cancel_time")
    private LocalDateTime cancelTime;

    private String remark;
}
