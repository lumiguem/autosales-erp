package com.erp.autos.erp_venta_autos.domain.service;

import com.erp.autos.erp_venta_autos.domain.dto.SaleCreateDTO;
import com.erp.autos.erp_venta_autos.domain.dto.SaleDetailDTO;
import com.erp.autos.erp_venta_autos.domain.model.Sale;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface SaleService {
    List<Sale> getAllSales();
    Optional<Sale> getSaleById(Integer id);
    Sale createSale(SaleCreateDTO dto);
    Sale updateSale(Integer id, Sale sale);
    void deleteSale(Integer id);
    Page<SaleDetailDTO> getAllSaleDetailsFiltered(
            Integer customerId,
            String customerName,
            Integer brandId,
            Integer usuarioId,
            LocalDateTime startDate,
            LocalDateTime endDate,
            Pageable pageable
    );

}

