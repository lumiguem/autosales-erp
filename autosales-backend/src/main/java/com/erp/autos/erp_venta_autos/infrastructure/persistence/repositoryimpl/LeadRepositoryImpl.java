package com.erp.autos.erp_venta_autos.infrastructure.persistence.repositoryimpl;

import com.erp.autos.erp_venta_autos.domain.enums.LeadStatus;
import com.erp.autos.erp_venta_autos.domain.model.Lead;
import com.erp.autos.erp_venta_autos.domain.repository.LeadRepository;
import com.erp.autos.erp_venta_autos.infrastructure.mapper.LeadMapper;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.jpa.JpaLeadRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
@RequiredArgsConstructor
public class LeadRepositoryImpl implements LeadRepository {
    private final JpaLeadRepository jpaLeadRepository;
    private final LeadMapper leadMapper;


    @Override
    public List<Lead> findAll() {
        return jpaLeadRepository.findAll()
                .stream()
                .map(leadMapper::toModel)
                .toList();
    }

    @Override
    public Lead save(Lead lead) {
        return leadMapper.toModel(jpaLeadRepository.save(leadMapper.toEntity(lead)));
    }

    @Override
    public Page<Lead> findAll(Pageable pageable) {
        return jpaLeadRepository.findAll(pageable)
                .map(leadMapper::toModel);
    }

    @Override
    public Page<Lead> findAllFiltered(String search, LeadStatus status, String source, Pageable pageable) {
        return jpaLeadRepository.findAllFiltered(search, status, source, pageable)
                .map(leadMapper::toModel);
    }

    @Override
    public Optional<Lead> findById(Long id) {
        return jpaLeadRepository.findById(id).map(leadMapper::toModel);
    }

    @Override
    public void deleteById(Long id) {
        jpaLeadRepository.deleteById(id);
    }
}
