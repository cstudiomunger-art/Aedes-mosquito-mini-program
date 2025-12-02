package com.yw.aedes.entity;

import lombok.Data;
import org.hibernate.annotations.CreationTimestamp;

import javax.persistence.*;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "product_order")
public class ProductOrder {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "product_id", nullable = false)
    private Long productId;

    @Column(name = "product_name")
    private String productName;

    @Column(name = "points_cost")
    private Integer pointsCost;

    @Column(nullable = false)
    private String status; // pending, completed, cancelled

    @Column(name = "order_time")
    @CreationTimestamp
    private LocalDateTime orderTime;

    @Column(name = "complete_time")
    private LocalDateTime completeTime;

    private String remark;
}
