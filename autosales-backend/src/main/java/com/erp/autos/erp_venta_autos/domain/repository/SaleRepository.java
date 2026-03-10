package com.erp.autos.erp_venta_autos.domain.repository;

import com.erp.autos.erp_venta_autos.domain.dto.SaleDetailDTO;
import com.erp.autos.erp_venta_autos.domain.model.Sale;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface SaleRepository {
    List<Sale> findAll();
    Optional<Sale> findById(Integer id);
    Sale save(Sale sale);
    boolean existsByQuoteId(Long quoteId);
    void deleteById(Integer id);
    Page<SaleDetailDTO> findAllSaleDetailsFiltered(
            Integer customerId,
            String customerName,
            Integer brandId,
            Integer usuarioId,
            LocalDateTime startDate,
            LocalDateTime endDate,
            Pageable pageable
    );
}

