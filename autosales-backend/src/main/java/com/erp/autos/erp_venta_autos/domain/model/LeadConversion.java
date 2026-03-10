package com.erp.autos.erp_venta_autos.domain.model;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LeadConversion {
    private Long id;
    private Long leadId;
    private Integer customerId;
    private LocalDateTime convertedAt;
}
