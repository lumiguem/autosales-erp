package com.erp.autos.erp_venta_autos.application.service;

import com.erp.autos.erp_venta_autos.domain.dto.SaleCreateDTO;
import com.erp.autos.erp_venta_autos.domain.dto.SaleDetailDTO;
import com.erp.autos.erp_venta_autos.domain.enums.CarStatus;
import com.erp.autos.erp_venta_autos.domain.model.Car;
import com.erp.autos.erp_venta_autos.domain.model.Customer;
import com.erp.autos.erp_venta_autos.domain.model.Sale;
import com.erp.autos.erp_venta_autos.domain.repository.CarRepository;
import com.erp.autos.erp_venta_autos.domain.repository.CustomerRepository;
import com.erp.autos.erp_venta_autos.domain.repository.SaleRepository;
import com.erp.autos.erp_venta_autos.domain.service.SaleService;
import com.erp.autos.erp_venta_autos.infrastructure.mapper.SaleMapper;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class SaleServiceImpl implements SaleService {

    private final SaleRepository saleRepository;
    private final CarRepository carRepository;
    private final CustomerRepository customerRepository;
    private final SaleMapper saleMapper;

    @Override
    public List<Sale> getAllSales() {
        return saleRepository.findAll();
    }

    @Override
    public Optional<Sale> getSaleById(Integer id) {
        return saleRepository.findById(id);
    }

    @Transactional
    @Override
    public Sale createSale(SaleCreateDTO dto) {
        if (dto.getQuoteId() != null && saleRepository.existsByQuoteId(dto.getQuoteId())) {
            throw new IllegalStateException("La cotizacion ya tiene una venta asociada");
        }

        // Obtener vehiculo
        Car car = carRepository.findById(dto.getCarId())
                .orElseThrow(() -> new NoSuchElementException("Vehiculo no encontrado"));

        // Validar estado
        if (car.getStatus() != CarStatus.DISPONIBLE) {
            throw new IllegalStateException("El vehiculo no esta disponible");
        }

        // Obtener cliente
        Customer customer = customerRepository.findById(dto.getCustomerId())
                .orElseThrow(() -> new NoSuchElementException("Cliente no encontrado"));

        // Crear venta
        Sale sale = new Sale();
        sale.setSaleDate(dto.getSaleDate() != null ? dto.getSaleDate() : LocalDateTime.now());
        sale.setTotalPrice(dto.getTotalPrice());
        sale.setQuoteId(dto.getQuoteId());
        sale.setCarId(car.getId());
        sale.setCustomerId(customer.getId());
        sale.setUsuarioId(dto.getUsuarioId());

        saleRepository.save(sale);

        // Cambiar estado del vehiculo
        car.setStatus(CarStatus.VENDIDO);
        carRepository.save(car);

        return sale;
    }

    @Override
    public Sale updateSale(Integer id, Sale sale) {
        return saleRepository.findById(id)
                .map(existing -> {
                    sale.setId(id);
                    return saleRepository.save(sale);
                })
                .orElseThrow(() -> new NoSuchElementException("Sale not found with id " + id));
    }

    @Override
    public void deleteSale(Integer id) {
        saleRepository.deleteById(id);
    }

    @Override
    public Page<SaleDetailDTO> getAllSaleDetailsFiltered(
            Integer customerId,
            String customerName,
            Integer brandId,
            Integer usuarioId,
            LocalDateTime startDate,
            LocalDateTime endDate,
            Pageable pageable
    ) {
        Pageable sortedPageable = PageRequest.of(
                pageable.getPageNumber(),
                pageable.getPageSize(),
                Sort.by(Sort.Direction.DESC, "saleDate")
        );

        return saleRepository.findAllSaleDetailsFiltered(
                customerId,
                customerName,
                brandId,
                usuarioId,
                startDate,
                endDate,
                sortedPageable
        );
    }

}
