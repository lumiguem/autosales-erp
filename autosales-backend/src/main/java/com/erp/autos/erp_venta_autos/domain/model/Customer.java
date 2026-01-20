package com.erp.autos.erp_venta_autos.domain.model;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Customer {
    private Integer id;
    private String name;
    private String lastname;
    private String dni;
    private String phone;
    private String email;
    private String address;
    private String company;
}

