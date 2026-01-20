package com.erp.autos.erp_venta_autos.domain.service;

import com.erp.autos.erp_venta_autos.domain.model.Lead;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;
import java.util.Optional;

public interface LeadService {
    Lead createLead(Lead lead);
    Page<Lead> getAllLeads(Pageable pageable);
    Optional<Lead> getLeadById(Long id);
    List<Lead> getAllLeads();
    void deleteLead(Long id);
}
