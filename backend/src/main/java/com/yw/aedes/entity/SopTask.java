package com.yw.aedes.entity;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;

/**
 * SOP Task Entity
 */
@Entity
@Table(name = "sop_tasks")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SopTask {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false, length = 50)
    private String area;

    @Column(nullable = false, length = 255)
    private String title;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(name = "points_reward", nullable = false)
    @Builder.Default
    private Integer pointsReward = 5;
}

