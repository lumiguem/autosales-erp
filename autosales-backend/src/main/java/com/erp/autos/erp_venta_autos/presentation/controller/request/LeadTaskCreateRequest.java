package com.erp.autos.erp_venta_autos.presentation.controller.request;

import com.erp.autos.erp_venta_autos.domain.enums.LeadTaskPriority;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
public class LeadTaskCreateRequest {
    private String title;
    private LocalDate dueDate;
    private LeadTaskPriority priority;
}
