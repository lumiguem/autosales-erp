package com.erp.autos.erp_venta_autos.domain.dto;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Builder
public class SaleDetailDTO {
    private Integer saleId;
    private Integer customerId;
    private String customerName;
    private Integer brandId;
    private String brandName;
    private Integer carId;
    private String carModel;
    private Integer year;
    private Long usuarioId;
    private String userName;
    private BigDecimal totalPrice;
    private LocalDateTime saleDate;

    public SaleDetailDTO(Integer saleId,
                         Integer customerId,
                         String customerName,
                         Integer brandId,
                         String brandName,
                         Integer carId,
                         String carModel,
                         Integer year,
                         Long usuarioId,
                         String userName,
                         BigDecimal totalPrice,
                         LocalDateTime saleDate) {
        this.saleId = saleId;
        this.customerId = customerId;
        this.customerName = customerName;
        this.brandId = brandId;
        this.brandName = brandName;
        this.carId = carId;
        this.carModel = carModel;
        this.year = year;
        this.usuarioId = usuarioId;
        this.userName = userName;
        this.totalPrice = totalPrice;
        this.saleDate = saleDate;
    }
}
