package com.erp.autos.erp_venta_autos.infrastructure.persistence.jpa;

import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.QuoteVersionEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface JpaQuoteVersionRepository extends JpaRepository<QuoteVersionEntity, Long> {
    List<QuoteVersionEntity> findByQuote_IdOrderByVersionDesc(Long quoteId);
    Optional<QuoteVersionEntity> findTopByQuote_IdOrderByVersionDesc(Long quoteId);
}
