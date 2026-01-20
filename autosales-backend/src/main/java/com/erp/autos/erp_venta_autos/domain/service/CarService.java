package com.erp.autos.erp_venta_autos.domain.service;

import com.erp.autos.erp_venta_autos.domain.dto.CarDetailDTO;
import com.erp.autos.erp_venta_autos.domain.enums.CarStatus;
import com.erp.autos.erp_venta_autos.domain.model.Car;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface CarService {
    List<CarDetailDTO> getAllCars();
    Car getCarById(Integer id);
    Car createCar(Car car);
    Car updateCar(Integer id, Car car);
    void deleteCar(Integer id);
    Page<CarDetailDTO> getAllCarDetails(Pageable pageable);
    List<CarDetailDTO> getCarsByBrand(Integer brandId);
    Page<CarDetailDTO> getCarsByLocation(Integer locationId, Pageable pageable);
    List<CarDetailDTO> getCarsByStatus(CarStatus status);


}
