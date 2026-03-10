package com.erp.autos.erp_venta_autos.domain.repository;

import com.erp.autos.erp_venta_autos.domain.enums.LeadStatus;
import com.erp.autos.erp_venta_autos.domain.model.Lead;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;
import java.util.Optional;

public interface LeadRepository {
    Lead save(Lead lead);
    Page<Lead> findAll(Pageable pageable);
    Page<Lead> findAllFiltered(String search, LeadStatus status, String source, Pageable pageable);
    Optional<Lead> findById(Long id);
    List<Lead> findAll();
    void deleteById(Long id);
}
