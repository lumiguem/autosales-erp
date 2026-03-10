package com.erp.autos.erp_venta_autos.presentation.controller.request;

import com.erp.autos.erp_venta_autos.domain.enums.LeadStatus;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class LeadStatusUpdateRequest {
    private LeadStatus status;
}
