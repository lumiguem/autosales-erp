package com.erp.autos.erp_venta_autos.domain.dto;

import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class QuoteCreateDTO {
    private Long leadId;
    private Integer customerId;
    private Integer carId;
    private Long createdBy;
    private LocalDateTime validUntil;
    private BigDecimal subtotal;
    private BigDecimal discountAmount;
    private BigDecimal taxAmount;
    private BigDecimal feesAmount;
    private BigDecimal totalAmount;
    private String notes;
}
