package com.erp.autos.erp_venta_autos.domain.model;

import com.erp.autos.erp_venta_autos.domain.enums.LeadActivityType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LeadActivity {
    private Long id;
    private Long leadId;
    private LeadActivityType type;
    private String comment;
    private LocalDateTime createdAt;
}
