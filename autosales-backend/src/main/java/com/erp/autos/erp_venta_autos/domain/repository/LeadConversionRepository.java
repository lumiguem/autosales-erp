package com.erp.autos.erp_venta_autos.domain.repository;

import com.erp.autos.erp_venta_autos.domain.model.LeadConversion;

import java.util.Optional;

public interface LeadConversionRepository {
    Optional<LeadConversion> findByLeadId(Long leadId);
    LeadConversion save(LeadConversion leadConversion);
}
