package com.erp.autos.erp_venta_autos.domain.model;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Location {
    private Integer id;
    private String sede;
    private String direccion;
    private String distrito;
}
