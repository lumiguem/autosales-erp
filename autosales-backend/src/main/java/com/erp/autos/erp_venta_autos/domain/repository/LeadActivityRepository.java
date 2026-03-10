package com.erp.autos.erp_venta_autos.domain.repository;

import com.erp.autos.erp_venta_autos.domain.model.LeadActivity;

import java.util.List;

public interface LeadActivityRepository {
    List<LeadActivity> findByLeadId(Long leadId);
    LeadActivity save(Long leadId, LeadActivity activity);
}
