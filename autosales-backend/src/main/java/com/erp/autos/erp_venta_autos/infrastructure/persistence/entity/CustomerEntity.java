package com.erp.autos.erp_venta_autos.infrastructure.persistence.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "customers")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CustomerEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false, length = 150)
    private String name;

    @Column(nullable = false, length = 150)
    private String lastname;

    @Column(nullable = false, length = 20)
    private String dni;

    @Column(length = 20)
    private String phone;

    @Column(length = 100, unique = false)
    private String email;

    @Column(length = 255)
    private String address;

    @Column(nullable = false, length = 150)
    private String company;

}

