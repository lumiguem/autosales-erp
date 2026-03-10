package com.erp.autos.erp_venta_autos.domain.model;

import com.erp.autos.erp_venta_autos.domain.enums.LeadTaskPriority;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LeadTask {
    private Long id;
    private Long leadId;
    private String title;
    private LocalDate dueDate;
    private LeadTaskPriority priority;
    private boolean done;
    private LocalDateTime createdAt;
}
