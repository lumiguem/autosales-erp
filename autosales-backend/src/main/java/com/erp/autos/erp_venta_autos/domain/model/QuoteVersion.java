package com.erp.autos.erp_venta_autos.domain.model;

import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class QuoteVersion {
    private Long id;
    private Long quoteId;
    private Integer version;
    private BigDecimal subtotal;
    private BigDecimal discountAmount;
    private BigDecimal taxAmount;
    private BigDecimal feesAmount;
    private BigDecimal totalAmount;
    private String notes;
    private Integer createdBy;
    private LocalDateTime createdAt;
    private List<QuoteItem> items;
}
