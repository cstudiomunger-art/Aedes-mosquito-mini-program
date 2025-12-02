package com.yw.aedes.entity;

import com.yw.aedes.enums.PointStatusEnum;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * Community Patrol Point Entity
 */
@Entity
@Table(name = "community_patrol_points")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CommunityPatrolPoint {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "reporter_id", nullable = false)
    private User reporter;

    @Column(nullable = false, precision = 10, scale = 7)
    private BigDecimal latitude;

    @Column(nullable = false, precision = 10, scale = 7)
    private BigDecimal longitude;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(columnDefinition = "TEXT")
    private String address;

    @Column(name = "photo_url", nullable = false, columnDefinition = "TEXT")
    private String photoUrl;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    @Builder.Default
    private PointStatusEnum status = PointStatusEnum.PENDING;

    @Column(name = "cleaned_photo_url", columnDefinition = "TEXT")
    private String cleanedPhotoUrl;

    @Column(name = "tool_return_photo_url", columnDefinition = "TEXT")
    private String toolReturnPhotoUrl;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "cleaner_id")
    private User cleaner; // 保留字段，但实际不使用，reporter就是cleaner

    @Column(name = "created_at", nullable = false, updatable = false)
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(name = "cleaned_at")
    private LocalDateTime cleanedAt;
}

