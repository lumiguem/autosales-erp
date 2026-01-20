package com.erp.autos.erp_venta_autos.infrastructure.persistence.repositoryimpl;

import com.erp.autos.erp_venta_autos.domain.model.Location;
import com.erp.autos.erp_venta_autos.domain.repository.LocationRepository;
import com.erp.autos.erp_venta_autos.infrastructure.mapper.LocationMapper;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.jpa.JpaLocationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Repository;

import java.awt.print.Pageable;
import java.util.List;
import java.util.Optional;

@Repository
@RequiredArgsConstructor
public class LocationRepositoryImpl implements LocationRepository {

    private final JpaLocationRepository jpaLocationRepository;
    private final LocationMapper locationMapper;

    @Override
    public List<Location> findAll() {
        return locationMapper.toDomainList(jpaLocationRepository.findAll());
    }

    @Override
    public Optional<Location> findById(Integer id) {
        return jpaLocationRepository.findById(id)
                .map(locationMapper::toDomain);
    }

    @Override
    public Location save(Location location) {
        return locationMapper.toDomain(jpaLocationRepository.save(locationMapper.toEntity(location)));
    }

    @Override
    public void deleteById(Integer id) {
        jpaLocationRepository.deleteById(id);
    }
}
