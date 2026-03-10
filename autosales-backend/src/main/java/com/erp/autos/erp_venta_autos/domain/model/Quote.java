package com.erp.autos.erp_venta_autos.domain.model;

import com.erp.autos.erp_venta_autos.domain.enums.QuoteStatus;
import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Quote {
    private Long id;
    private Long leadId;
    private Integer customerId;
    private Integer carId;
    private QuoteStatus status;
    private Integer versionCurrent;
    private LocalDateTime validUntil;
    private Integer createdBy;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
