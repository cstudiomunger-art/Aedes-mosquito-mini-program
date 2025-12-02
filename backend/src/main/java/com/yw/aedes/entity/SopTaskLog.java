package com.yw.aedes.entity;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import java.time.LocalDateTime;

/**
 * SOP Task Log Entity
 */
@Entity
@Table(name = "sop_task_logs")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SopTaskLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "sop_task_id", nullable = false)
    private SopTask sopTask;

    @Column(nullable = false, length = 20)
    private String action;

    @Column(name = "ar_photo_url", columnDefinition = "TEXT")
    private String arPhotoUrl;

    @Column(name = "created_at", nullable = false, updatable = false)
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();
}

