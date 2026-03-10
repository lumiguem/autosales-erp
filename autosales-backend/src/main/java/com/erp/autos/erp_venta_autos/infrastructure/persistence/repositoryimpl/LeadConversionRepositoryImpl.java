package com.erp.autos.erp_venta_autos.infrastructure.persistence.repositoryimpl;

import com.erp.autos.erp_venta_autos.domain.model.LeadConversion;
import com.erp.autos.erp_venta_autos.domain.repository.LeadConversionRepository;
import com.erp.autos.erp_venta_autos.infrastructure.mapper.LeadConversionMapper;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.jpa.JpaLeadConversionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
@RequiredArgsConstructor
public class LeadConversionRepositoryImpl implements LeadConversionRepository {

    private final JpaLeadConversionRepository jpaLeadConversionRepository;
    private final LeadConversionMapper leadConversionMapper;

    @Override
    public Optional<LeadConversion> findByLeadId(Long leadId) {
        return jpaLeadConversionRepository.findByLeadId(leadId)
                .map(leadConversionMapper::toModel);
    }

    @Override
    public LeadConversion save(LeadConversion leadConversion) {
        return leadConversionMapper.toModel(
                jpaLeadConversionRepository.save(leadConversionMapper.toEntity(leadConversion))
        );
    }
}
