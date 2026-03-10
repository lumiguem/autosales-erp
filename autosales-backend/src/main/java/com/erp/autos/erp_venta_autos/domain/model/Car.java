package com.erp.autos.erp_venta_autos.domain.model;


import com.erp.autos.erp_venta_autos.domain.enums.CarStatus;
import lombok.*;
import java.time.LocalDate;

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
    private String soatNumber;
    private LocalDate soatExpiryDate;
    private String technicalReviewNumber;
    private LocalDate technicalReviewExpiryDate;
    private Boolean prepCleaned;
    private Boolean prepPhotosReady;
    private Boolean prepInspected;
    private Boolean prepAccessoriesChecked;
    private Boolean prepReadyForSale;
}

