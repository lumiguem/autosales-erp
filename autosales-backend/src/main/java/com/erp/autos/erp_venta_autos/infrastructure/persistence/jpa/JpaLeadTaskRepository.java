package com.erp.autos.erp_venta_autos.infrastructure.persistence.jpa;

import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.LeadTaskEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

public interface JpaLeadTaskRepository extends JpaRepository<LeadTaskEntity, Long> {
    List<LeadTaskEntity> findByLead_IdOrderByCreatedAtDesc(Long leadId);
    Optional<LeadTaskEntity> findByIdAndLead_Id(Long id, Long leadId);
    @Modifying
    @Transactional
    void deleteByIdAndLead_Id(Long id, Long leadId);
}
