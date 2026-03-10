package com.erp.autos.erp_venta_autos.domain.dto;

import lombok.*;

import java.math.BigDecimal;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class QuoteVersionCreateDTO {
    private Long createdBy;
    private BigDecimal subtotal;
    private BigDecimal discountAmount;
    private BigDecimal taxAmount;
    private BigDecimal feesAmount;
    private BigDecimal totalAmount;
    private String notes;
    private List<QuoteItemDTO> items;
}
