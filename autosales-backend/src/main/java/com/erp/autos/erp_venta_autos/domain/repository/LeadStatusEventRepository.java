package com.erp.autos.erp_venta_autos.domain.repository;

import com.erp.autos.erp_venta_autos.domain.model.LeadStatusEvent;

import java.util.List;

public interface LeadStatusEventRepository {
    List<LeadStatusEvent> findByLeadId(Long leadId);
    LeadStatusEvent save(Long leadId, LeadStatusEvent event);
}
