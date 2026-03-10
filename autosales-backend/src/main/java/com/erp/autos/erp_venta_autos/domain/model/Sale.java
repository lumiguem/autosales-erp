package com.erp.autos.erp_venta_autos.domain.model;

import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
public class Sale {
    private Integer id;
    private LocalDateTime saleDate;
    private BigDecimal totalPrice;
    private Long quoteId;

    private Integer carId;       // Solo ID, no el objeto Car
    private Integer customerId;  // Solo ID, no el objeto Customer
    private Integer usuarioId;      // Solo ID, no el objeto User
}

