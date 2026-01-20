package com.erp.autos.erp_venta_autos.presentation.controller;


import com.erp.autos.erp_venta_autos.domain.dto.CarDetailDTO;
import com.erp.autos.erp_venta_autos.domain.enums.CarStatus;
import com.erp.autos.erp_venta_autos.domain.model.Car;
import com.erp.autos.erp_venta_autos.domain.service.CarService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cars")
@RequiredArgsConstructor
public class CarController {

    private final CarService carService;

    @GetMapping
    public ResponseEntity<List<CarDetailDTO>> getCars(
            @RequestParam(required = false) CarStatus status) {

        if (status != null) {
            return ResponseEntity.ok(carService.getCarsByStatus(status));
        }

        return ResponseEntity.ok(carService.getAllCars());
    }


    @GetMapping("/paged")
    public ResponseEntity<Page<CarDetailDTO>> getAllCarsPaged(Pageable pageable) {
        return ResponseEntity.ok(carService.getAllCarDetails(pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Car> getCarById(@PathVariable Integer id) {
        return ResponseEntity.ok(carService.getCarById(id));
    }

    @GetMapping("/brand/{brandId}")
    public ResponseEntity<List<CarDetailDTO>> getCarsByBrand(@PathVariable Integer brandId) {
        return ResponseEntity.ok(carService.getCarsByBrand(brandId));
    }

    @GetMapping("/location/{locationId}")
    public ResponseEntity<Page<CarDetailDTO>> getCarsByLocation(
            @PathVariable Integer locationId,
            Pageable pageable
    ) {
        return ResponseEntity.ok(carService.getCarsByLocation(locationId, pageable));
    }

    @PostMapping
    public ResponseEntity<Car> createCar(@RequestBody Car car) {
        return ResponseEntity.ok(carService.createCar(car));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Car> updateCar(@PathVariable Integer id, @RequestBody Car car) {
        return ResponseEntity.ok(carService.updateCar(id, car));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCar(@PathVariable Integer id) {
        carService.deleteCar(id);
        return ResponseEntity.noContent().build();
    }
}

