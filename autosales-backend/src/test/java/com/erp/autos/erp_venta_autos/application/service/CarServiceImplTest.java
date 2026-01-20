package com.erp.autos.erp_venta_autos.application.service;

import com.erp.autos.erp_venta_autos.domain.enums.CarStatus;
import com.erp.autos.erp_venta_autos.domain.model.Car;
import com.erp.autos.erp_venta_autos.domain.repository.CarRepository;
import com.erp.autos.erp_venta_autos.infrastructure.mapper.CarMapper;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CarServiceImplTest {

    @Mock
    private CarRepository carRepository;

    @Mock
    private CarMapper carMapper;

    @InjectMocks
    private CarServiceImpl carService;

    @Test
    void updateCar_ok_actualizaDatosCorrectamente() {

        //  Existente
        Car existing = new Car();
        existing.setId(1);
        existing.setModel("Corolla");
        existing.setYear(2020);
        existing.setPrice(18000.0);
        existing.setStatus(CarStatus.DISPONIBLE);

        Car update = new Car();
        update.setModel("Corolla Hybrid");
        update.setYear(2022);
        update.setPrice(20000.0);
        update.setColor("Blanco");
        update.setMileage(1000);
        update.setBrandId(1);
        update.setLocationId(2);
        update.setStatus(CarStatus.DISPONIBLE);

        when(carRepository.findById(1)).thenReturn(Optional.of(existing));
        when(carRepository.save(any(Car.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        // 🔹 Act
        Car result = carService.updateCar(1, update);

        // 🔹 Assert
        assertNotNull(result);
        assertEquals("Corolla Hybrid", result.getModel());
        assertEquals(2022, result.getYear());
        assertEquals(20000.0, result.getPrice());
        assertEquals("Blanco", result.getColor());
        assertEquals(1000, result.getMileage());
        assertEquals(1, result.getBrandId());
        assertEquals(2, result.getLocationId());
        assertEquals(CarStatus.DISPONIBLE, result.getStatus());

        verify(carRepository).findById(1);
        verify(carRepository).save(existing);
    }
}
