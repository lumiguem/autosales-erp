package com.erp.autos.erp_venta_autos.domain.model;

import com.erp.autos.erp_venta_autos.domain.enums.QuoteItemType;
import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class QuoteItem {
    private Long id;
    private Long quoteVersionId;
    private QuoteItemType itemType;
    private String description;
    private BigDecimal quantity;
    private BigDecimal unitPrice;
    private BigDecimal lineTotal;
}
