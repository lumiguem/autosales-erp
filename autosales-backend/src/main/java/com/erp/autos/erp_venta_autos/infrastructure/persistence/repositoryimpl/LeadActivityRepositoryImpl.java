package com.erp.autos.erp_venta_autos.infrastructure.persistence.repositoryimpl;

import com.erp.autos.erp_venta_autos.domain.model.LeadActivity;
import com.erp.autos.erp_venta_autos.domain.repository.LeadActivityRepository;
import com.erp.autos.erp_venta_autos.infrastructure.mapper.LeadActivityMapper;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.LeadActivityEntity;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.jpa.JpaLeadActivityRepository;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.jpa.JpaLeadRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
@RequiredArgsConstructor
public class LeadActivityRepositoryImpl implements LeadActivityRepository {
    private final JpaLeadActivityRepository jpaLeadActivityRepository;
    private final JpaLeadRepository jpaLeadRepository;
    private final LeadActivityMapper leadActivityMapper;

    @Override
    public List<LeadActivity> findByLeadId(Long leadId) {
        return jpaLeadActivityRepository.findByLead_IdOrderByCreatedAtDesc(leadId)
                .stream()
                .map(leadActivityMapper::toModel)
                .toList();
    }

    @Override
    public LeadActivity save(Long leadId, LeadActivity activity) {
        LeadActivityEntity entity = leadActivityMapper.toEntity(activity);
        entity.setLead(jpaLeadRepository.getReferenceById(leadId));
        return leadActivityMapper.toModel(jpaLeadActivityRepository.save(entity));
    }
}
