package com.erp.autos.erp_venta_autos.infrastructure.persistence.entity;

import com.erp.autos.erp_venta_autos.domain.enums.CarStatus;
import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "cars")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CarEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false, length = 100)
    private String model;

    @Column(nullable = false)
    private Integer year;

    @Column(nullable = false, length = 100)
    private String vin;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal price;

    @Column(nullable = false, length = 50)
    private String color;

    @Column(nullable = false)
    private Integer mileage;

    // Relación con brand
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "brand_id", nullable = false)
    private BrandEntity brand;

    @Column(nullable = false, length = 500)
    private String image;

    // Relacion con location
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "location_id", nullable = false)
    private LocationEntity location;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 50)
    private CarStatus status;

    @Column(name = "soat_number", length = 100)
    private String soatNumber;

    @Column(name = "soat_expiry_date")
    private LocalDate soatExpiryDate;

    @Column(name = "technical_review_number", length = 100)
    private String technicalReviewNumber;

    @Column(name = "technical_review_expiry_date")
    private LocalDate technicalReviewExpiryDate;

    @Column(name = "prep_cleaned", nullable = false)
    private Boolean prepCleaned = false;

    @Column(name = "prep_photos_ready", nullable = false)
    private Boolean prepPhotosReady = false;

    @Column(name = "prep_inspected", nullable = false)
    private Boolean prepInspected = false;

    @Column(name = "prep_accessories_checked", nullable = false)
    private Boolean prepAccessoriesChecked = false;

    @Column(name = "prep_ready_for_sale", nullable = false)
    private Boolean prepReadyForSale = false;
}

