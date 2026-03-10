package com.erp.autos.erp_venta_autos.domain.dto;

import com.erp.autos.erp_venta_autos.domain.enums.CarStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@Builder
@AllArgsConstructor
public class CarDetailDTO {
    private Integer id;
    private String model;
    private Integer year;
    private String vin;
    private BigDecimal  price;
    private String color;
    private Integer mileage;
    private Integer brandId;
    private String brandName;
    private String image;
    private Integer locationId;
    private String sede;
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
