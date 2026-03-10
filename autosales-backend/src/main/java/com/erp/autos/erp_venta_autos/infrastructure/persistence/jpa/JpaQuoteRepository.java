package com.erp.autos.erp_venta_autos.infrastructure.persistence.jpa;

import com.erp.autos.erp_venta_autos.domain.enums.QuoteStatus;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.QuoteEntity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;

public interface JpaQuoteRepository extends JpaRepository<QuoteEntity, Long> {

    @Query("""
        SELECT q
        FROM QuoteEntity q
        WHERE (:leadId IS NULL OR q.lead.id = :leadId)
          AND (:customerId IS NULL OR q.customer.id = :customerId)
          AND (:carId IS NULL OR q.car.id = :carId)
          AND (:status IS NULL OR q.status = :status)
          AND (:from IS NULL OR q.createdAt >= :from)
          AND (:to IS NULL OR q.createdAt <= :to)
        """)
    Page<QuoteEntity> findAllFiltered(
            @Param("leadId") Long leadId,
            @Param("customerId") Integer customerId,
            @Param("carId") Integer carId,
            @Param("status") QuoteStatus status,
            @Param("from") LocalDateTime from,
            @Param("to") LocalDateTime to,
            Pageable pageable
    );
}
