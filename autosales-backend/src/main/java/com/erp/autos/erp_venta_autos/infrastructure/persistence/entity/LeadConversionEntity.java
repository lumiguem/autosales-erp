package com.erp.autos.erp_venta_autos.infrastructure.persistence.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "lead_conversions")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LeadConversionEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "lead_id", nullable = false, unique = true)
    private Long leadId;

    @Column(name = "customer_id", nullable = false)
    private Integer customerId;

    @Column(name = "converted_at", nullable = false, updatable = false)
    private LocalDateTime convertedAt = LocalDateTime.now();

    @PrePersist
    public void prePersist() {
        if (convertedAt == null) {
            convertedAt = LocalDateTime.now();
        }
    }
}
