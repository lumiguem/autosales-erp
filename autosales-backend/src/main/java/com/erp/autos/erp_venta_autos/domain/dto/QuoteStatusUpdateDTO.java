package com.erp.autos.erp_venta_autos.domain.dto;

import com.erp.autos.erp_venta_autos.domain.enums.QuoteStatus;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class QuoteStatusUpdateDTO {
    private QuoteStatus status;
    private String reason;
}
