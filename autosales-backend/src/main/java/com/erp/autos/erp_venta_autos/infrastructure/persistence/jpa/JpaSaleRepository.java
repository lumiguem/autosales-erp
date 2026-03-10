package com.erp.autos.erp_venta_autos.infrastructure.persistence.jpa;

import com.erp.autos.erp_venta_autos.domain.dto.SaleDetailDTO;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.SaleEntity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;

public interface JpaSaleRepository extends JpaRepository<SaleEntity, Integer>, JpaSpecificationExecutor<SaleEntity> {
    boolean existsByQuote_Id(Long quoteId);
}
