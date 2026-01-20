package com.erp.autos.erp_venta_autos.infrastructure.persistence.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "locations")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LocationEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false, unique = true, length = 100)
    private String sede;

    @Column(nullable = false, unique = true, length = 100)
    private String direccion;

    @Column(nullable = false, unique = true, length = 100)
    private String distrito;
}
