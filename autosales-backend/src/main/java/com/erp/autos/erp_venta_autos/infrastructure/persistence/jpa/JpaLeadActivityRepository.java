package com.erp.autos.erp_venta_autos.infrastructure.persistence.jpa;

import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.LeadActivityEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface JpaLeadActivityRepository extends JpaRepository<LeadActivityEntity, Long> {
    List<LeadActivityEntity> findByLead_IdOrderByCreatedAtDesc(Long leadId);
}
