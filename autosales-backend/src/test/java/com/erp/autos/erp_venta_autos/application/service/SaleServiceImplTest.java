package com.erp.autos.erp_venta_autos.application.service;

import com.erp.autos.erp_venta_autos.domain.dto.SaleCreateDTO;
import com.erp.autos.erp_venta_autos.domain.enums.CarStatus;
import com.erp.autos.erp_venta_autos.domain.model.Car;
import com.erp.autos.erp_venta_autos.domain.model.Customer;
import com.erp.autos.erp_venta_autos.domain.model.Sale;
import com.erp.autos.erp_venta_autos.domain.repository.CarRepository;
import com.erp.autos.erp_venta_autos.domain.repository.CustomerRepository;
import com.erp.autos.erp_venta_autos.domain.repository.SaleRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class SaleServiceImplTest {

    @Mock
    private SaleRepository saleRepository;

    @Mock
    private CarRepository carRepository;

    @Mock
    private CustomerRepository customerRepository;

    @InjectMocks
    private SaleServiceImpl saleService;

    @Test
    void createSale_ok_vehicleDisponible_cambiaEstadoAVendido() {

        // Arrange
        SaleCreateDTO dto = SaleCreateDTO.builder()
                .carId(1)
                .customerId(2)
                .usuarioId(3)
                .totalPrice(new BigDecimal("25000.50"))
                .build();

        Car car = new Car();
        car.setId(1);
        car.setStatus(CarStatus.DISPONIBLE);

        Customer customer = new Customer();
        customer.setId(2);

        when(carRepository.findById(1)).thenReturn(Optional.of(car));
        when(customerRepository.findById(2)).thenReturn(Optional.of(customer));
        when(saleRepository.save(any(Sale.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        // Act
        Sale sale = saleService.createSale(dto);

        // Assert
        assertNotNull(sale);
        assertEquals(dto.getTotalPrice(), sale.getTotalPrice());
        assertEquals(1, sale.getCarId());
        assertEquals(2, sale.getCustomerId());
        assertEquals(CarStatus.VENDIDO, car.getStatus());

        verify(carRepository).save(car);
    }
}
