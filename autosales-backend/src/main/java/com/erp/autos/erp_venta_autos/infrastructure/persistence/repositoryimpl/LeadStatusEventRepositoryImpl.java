package com.erp.autos.erp_venta_autos.infrastructure.persistence.repositoryimpl;

import com.erp.autos.erp_venta_autos.domain.model.LeadStatusEvent;
import com.erp.autos.erp_venta_autos.domain.repository.LeadStatusEventRepository;
import com.erp.autos.erp_venta_autos.infrastructure.mapper.LeadStatusEventMapper;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.LeadStatusEventEntity;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.jpa.JpaLeadRepository;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.jpa.JpaLeadStatusEventRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
@RequiredArgsConstructor
public class LeadStatusEventRepositoryImpl implements LeadStatusEventRepository {
    private final JpaLeadStatusEventRepository jpaLeadStatusEventRepository;
    private final JpaLeadRepository jpaLeadRepository;
    private final LeadStatusEventMapper leadStatusEventMapper;

    @Override
    public List<LeadStatusEvent> findByLeadId(Long leadId) {
        return jpaLeadStatusEventRepository.findByLead_IdOrderByCreatedAtDesc(leadId)
                .stream()
                .map(leadStatusEventMapper::toModel)
                .toList();
    }

    @Override
    public LeadStatusEvent save(Long leadId, LeadStatusEvent event) {
        LeadStatusEventEntity entity = leadStatusEventMapper.toEntity(event);
        entity.setLead(jpaLeadRepository.getReferenceById(leadId));
        return leadStatusEventMapper.toModel(jpaLeadStatusEventRepository.save(entity));
    }
}
