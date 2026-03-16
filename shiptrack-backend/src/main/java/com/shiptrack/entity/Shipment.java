package com.shiptrack.entity;

import java.math.BigDecimal;
import java.time.LocalDate;

import com.shiptrack.entity.base.BaseEntity;
import com.shiptrack.entity.enums.ShipmentStatusEnum;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name = "shipments")
public class Shipment extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "tracking_code", length = 50, unique = true)
    private String trackingCode;

    @Column(name = "from_location", length = 255)
    private String fromLocation;

    @Column(name = "to_location", length = 255)
    private String toLocation;

    @Column(precision = 10, scale = 2)
    private BigDecimal weight;

    @Column(name = "total_price", precision = 15, scale = 2)
    private BigDecimal totalPrice;

    @Enumerated(EnumType.STRING)
    private ShipmentStatusEnum status;

    @Column(name = "estimated_delivery")
    private LocalDate estimatedDelivery;

    @Column(name = "product_link", length = 500)
    private String productLink;

    @Column(length = 100)
    private String platform;

    @Column(columnDefinition = "TEXT")
    private String note;

    // Relationship
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_id")
    private Customer customer;
}
