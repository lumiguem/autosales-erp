package com.erp.autos.erp_venta_autos.infrastructure.persistence.jpa;

import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.LeadStatusEventEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface JpaLeadStatusEventRepository extends JpaRepository<LeadStatusEventEntity, Long> {
    List<LeadStatusEventEntity> findByLead_IdOrderByCreatedAtDesc(Long leadId);
}
