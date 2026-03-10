package com.erp.autos.erp_venta_autos.application.service;


import com.erp.autos.erp_venta_autos.domain.dto.CarDetailDTO;
import com.erp.autos.erp_venta_autos.domain.enums.CarStatus;
import com.erp.autos.erp_venta_autos.domain.model.Car;
import com.erp.autos.erp_venta_autos.domain.repository.CarRepository;
import com.erp.autos.erp_venta_autos.domain.service.CarService;
import com.erp.autos.erp_venta_autos.infrastructure.mapper.CarMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CarServiceImpl implements CarService {

    private final CarRepository carRepository;
    private final CarMapper carMapper;

    @Override
    public List<CarDetailDTO> getAllCars() {
        return carRepository.findAllCarDetails(Pageable.unpaged()).getContent();
    }

    @Override
    public Page<CarDetailDTO> getAllCarDetails(Pageable pageable) {
        return carRepository.findAllCarDetails(pageable);
    }

    @Override
    public List<CarDetailDTO> getCarsByBrand(Integer brandId) {
        return carRepository.findCarsByBrand(brandId);
    }

    @Override
    public Page<CarDetailDTO> getCarsByLocation(Integer locationId, Pageable pageable) {
        return carRepository.findCarsByLocation(locationId, pageable);
    }

    @Override
    public Car getCarById(Integer id) {
        return carRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Car not found"));
    }
    @Override
    public List<CarDetailDTO> getCarsByStatus(CarStatus status) {
        return carRepository.findByStatus(status)
                .stream()
                .map(carMapper::toDetailDTO)
                .toList();
    }

    @Override
    public Car createCar(Car car) {
        car.setPrepCleaned(Boolean.TRUE.equals(car.getPrepCleaned()));
        car.setPrepPhotosReady(Boolean.TRUE.equals(car.getPrepPhotosReady()));
        car.setPrepInspected(Boolean.TRUE.equals(car.getPrepInspected()));
        car.setPrepAccessoriesChecked(Boolean.TRUE.equals(car.getPrepAccessoriesChecked()));
        car.setPrepReadyForSale(isReadyForSale(car));
        return carRepository.save(car);
    }

    @Override
    public Car updateCar(Integer id, Car car) {
        Car existing = getCarById(id);
        existing.setModel(car.getModel());
        existing.setYear(car.getYear());
        existing.setPrice(car.getPrice());
        existing.setColor(car.getColor());
        existing.setMileage(car.getMileage());
        existing.setBrandId(car.getBrandId());
        existing.setImage(car.getImage());
        existing.setLocationId(car.getLocationId());
        existing.setStatus(car.getStatus());
        existing.setSoatNumber(car.getSoatNumber());
        existing.setSoatExpiryDate(car.getSoatExpiryDate());
        existing.setTechnicalReviewNumber(car.getTechnicalReviewNumber());
        existing.setTechnicalReviewExpiryDate(car.getTechnicalReviewExpiryDate());
        existing.setPrepCleaned(Boolean.TRUE.equals(car.getPrepCleaned()));
        existing.setPrepPhotosReady(Boolean.TRUE.equals(car.getPrepPhotosReady()));
        existing.setPrepInspected(Boolean.TRUE.equals(car.getPrepInspected()));
        existing.setPrepAccessoriesChecked(Boolean.TRUE.equals(car.getPrepAccessoriesChecked()));
        existing.setPrepReadyForSale(isReadyForSale(existing));
        return carRepository.save(existing);
    }

    @Override
    public void deleteCar(Integer id) {
        carRepository.deleteById(id);
    }

    private boolean isReadyForSale(Car car) {
        return Boolean.TRUE.equals(car.getPrepCleaned())
                && Boolean.TRUE.equals(car.getPrepPhotosReady())
                && Boolean.TRUE.equals(car.getPrepInspected())
                && Boolean.TRUE.equals(car.getPrepAccessoriesChecked());
    }
}
