package com.erp.autos.erp_venta_autos.application.service;


import com.erp.autos.erp_venta_autos.domain.enums.LeadStatus;
import com.erp.autos.erp_venta_autos.domain.model.Lead;
import com.erp.autos.erp_venta_autos.domain.repository.LeadRepository;
import com.erp.autos.erp_venta_autos.domain.service.LeadService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class LeadServiceImpl implements LeadService {

    private final LeadRepository leadRepository;

    public LeadServiceImpl(LeadRepository leadRepository) {
        this.leadRepository = leadRepository;
    }

    @Override
    public Lead createLead(Lead lead) {
        if (lead.getStatus() == null) {
            lead.setStatus(LeadStatus.NEW); //
        }
        return leadRepository.save(lead);
    }

    @Override
    public Page<Lead> getAllLeads(Pageable pageable) {
        return leadRepository.findAll(pageable);
    }

    @Override
    public Optional<Lead> getLeadById(Long id) {
        return leadRepository.findById(id);
    }

    @Override
    public List<Lead> getAllLeads() {
        return leadRepository.findAll();
    }

    @Override
    public void deleteLead(Long id) {
        leadRepository.deleteById(id);
    }
}

