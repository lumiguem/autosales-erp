package com.erp.autos.erp_venta_autos.domain.repository;

import com.erp.autos.erp_venta_autos.domain.dto.CarDetailDTO;
import com.erp.autos.erp_venta_autos.domain.enums.CarStatus;
import com.erp.autos.erp_venta_autos.domain.model.Car;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;
import java.util.Optional;

public interface CarRepository {
    List<Car> findAll();
    Optional<Car> findById(Integer id);
    Car save(Car car);
    void deleteById(Integer id);
    Page<CarDetailDTO> findAllCarDetails(Pageable pageable);
    List<CarDetailDTO> findCarsByBrand(Integer brandId);
    Page<CarDetailDTO> findCarsByLocation(Integer locationId, Pageable pageable);
    List<Car> findByStatus(CarStatus status);
}

