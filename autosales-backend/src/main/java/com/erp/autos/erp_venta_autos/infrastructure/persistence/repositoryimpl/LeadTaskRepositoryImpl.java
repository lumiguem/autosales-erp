package com.erp.autos.erp_venta_autos.infrastructure.persistence.repositoryimpl;

import com.erp.autos.erp_venta_autos.domain.model.LeadTask;
import com.erp.autos.erp_venta_autos.domain.repository.LeadTaskRepository;
import com.erp.autos.erp_venta_autos.infrastructure.mapper.LeadTaskMapper;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.LeadTaskEntity;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.jpa.JpaLeadRepository;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.jpa.JpaLeadTaskRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
@RequiredArgsConstructor
public class LeadTaskRepositoryImpl implements LeadTaskRepository {
    private final JpaLeadTaskRepository jpaLeadTaskRepository;
    private final JpaLeadRepository jpaLeadRepository;
    private final LeadTaskMapper leadTaskMapper;

    @Override
    public List<LeadTask> findByLeadId(Long leadId) {
        return jpaLeadTaskRepository.findByLead_IdOrderByCreatedAtDesc(leadId)
                .stream()
                .map(leadTaskMapper::toModel)
                .toList();
    }

    @Override
    public LeadTask save(Long leadId, LeadTask task) {
        LeadTaskEntity entity = leadTaskMapper.toEntity(task);
        entity.setLead(jpaLeadRepository.getReferenceById(leadId));
        return leadTaskMapper.toModel(jpaLeadTaskRepository.save(entity));
    }

    @Override
    public Optional<LeadTask> findByIdAndLeadId(Long id, Long leadId) {
        return jpaLeadTaskRepository.findByIdAndLead_Id(id, leadId)
                .map(leadTaskMapper::toModel);
    }

    @Override
    public void deleteByIdAndLeadId(Long id, Long leadId) {
        jpaLeadTaskRepository.deleteByIdAndLead_Id(id, leadId);
    }
}
