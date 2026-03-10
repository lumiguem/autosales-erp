package com.erp.autos.erp_venta_autos.domain.repository;

import com.erp.autos.erp_venta_autos.domain.model.LeadTask;

import java.util.List;
import java.util.Optional;

public interface LeadTaskRepository {
    List<LeadTask> findByLeadId(Long leadId);
    LeadTask save(Long leadId, LeadTask task);
    Optional<LeadTask> findByIdAndLeadId(Long id, Long leadId);
    void deleteByIdAndLeadId(Long id, Long leadId);
}
