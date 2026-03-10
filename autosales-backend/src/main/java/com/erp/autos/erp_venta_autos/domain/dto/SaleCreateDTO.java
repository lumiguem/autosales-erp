package com.erp.autos.erp_venta_autos.domain.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
public class SaleCreateDTO {
    private LocalDateTime saleDate;
    private BigDecimal totalPrice;
    private Long quoteId;
    private Integer carId;
    private Integer customerId;
    private Integer usuarioId;
}
