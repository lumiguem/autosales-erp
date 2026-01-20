package com.erp.autos.erp_venta_autos.infrastructure.persistence.repositoryimpl;

import com.erp.autos.erp_venta_autos.domain.dto.CarDetailDTO;
import com.erp.autos.erp_venta_autos.domain.enums.CarStatus;
import com.erp.autos.erp_venta_autos.domain.model.Car;
import com.erp.autos.erp_venta_autos.domain.repository.CarRepository;
import com.erp.autos.erp_venta_autos.infrastructure.mapper.CarMapper;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.BrandEntity;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.CarEntity;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.LocationEntity;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.jpa.JpaCarRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
@RequiredArgsConstructor
public class CarRepositoryImpl implements CarRepository {

    private final JpaCarRepository jpaCarRepository;
    private final CarMapper carMapper;

    @Override
    public List<Car> findAll() {
        return carMapper.toDomainList(jpaCarRepository.findAll());
    }

    @Override
    public Page<CarDetailDTO> findAllCarDetails(Pageable pageable) {
        return jpaCarRepository.findAllCarDetails(pageable);
    }

    @Override
    public List<CarDetailDTO> findCarsByBrand(Integer brandId) {
        return jpaCarRepository.findCarsByBrandId(brandId);
    }

    @Override
    public Page<CarDetailDTO> findCarsByLocation(Integer locationId, Pageable pageable) {
        return jpaCarRepository.findCarsByLocationId(locationId, pageable);
    }

    @Override
    public List<Car> findByStatus(CarStatus status) {
        return carMapper.toDomainList(
                jpaCarRepository.findByStatus(status)
        );
    }

    @Override
    public Optional<Car> findById(Integer id) {
        return jpaCarRepository.findById(id)
                .map(carMapper::toDomain);
    }

    @Override
    public Car save(Car car) {
        CarEntity entity = carMapper.toEntity(car);

        entity.setBrand(
                BrandEntity.builder().id(car.getBrandId()).build()
        );

        entity.setLocation(
                LocationEntity.builder().id(car.getLocationId()).build()
        );

        CarEntity saved = jpaCarRepository.save(entity);
        return carMapper.toDomain(saved);
    }

    @Override
    public void deleteById(Integer id) {
        jpaCarRepository.deleteById(id);
    }
}

