package com.erp.autos.erp_venta_autos.infrastructure.persistence.jpa;

import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.QuoteItemEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface JpaQuoteItemRepository extends JpaRepository<QuoteItemEntity, Long> {
    List<QuoteItemEntity> findByQuoteVersion_Id(Long quoteVersionId);
}
