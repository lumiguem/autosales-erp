package com.erp.autos.erp_venta_autos.presentation.controller.request;

import com.erp.autos.erp_venta_autos.domain.enums.LeadActivityType;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class LeadActivityCreateRequest {
    private LeadActivityType type;
    private String comment;
}
