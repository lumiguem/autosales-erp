package com.erp.autos.erp_venta_autos.domain.model;


import com.erp.autos.erp_venta_autos.domain.enums.CarStatus;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Car {
    private Integer id;
    private String model;
    private Integer year;
    private String vin;
    private Double price;
    private String color;
    private Integer mileage;
    private Integer brandId; // Relación con Brand
    private String image;
    private Integer locationId;
    private CarStatus status;
}

