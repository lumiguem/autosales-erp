package com.erp.autos.erp_venta_autos.infrastructure.persistence.jpa;

import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.LeadConversionEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface JpaLeadConversionRepository extends JpaRepository<LeadConversionEntity, Long> {
    Optional<LeadConversionEntity> findByLeadId(Long leadId);
}
