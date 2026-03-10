package com.erp.autos.erp_venta_autos.infrastructure.persistence.jpa;

import com.erp.autos.erp_venta_autos.domain.enums.LeadStatus;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.LeadEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface JpaLeadRepository extends JpaRepository<LeadEntity, Long> {
    @Query("""
        SELECT l
        FROM LeadEntity l
        WHERE (
            :search IS NULL OR :search = '' OR
            LOWER(CONCAT(COALESCE(l.name, ''), ' ', COALESCE(l.lastname, ''))) LIKE LOWER(CONCAT('%', :search, '%')) OR
            LOWER(COALESCE(l.email, '')) LIKE LOWER(CONCAT('%', :search, '%')) OR
            LOWER(COALESCE(l.phone, '')) LIKE LOWER(CONCAT('%', :search, '%')) OR
            LOWER(COALESCE(l.dni, '')) LIKE LOWER(CONCAT('%', :search, '%')) OR
            LOWER(COALESCE(l.company, '')) LIKE LOWER(CONCAT('%', :search, '%'))
        )
        AND (:status IS NULL OR l.status = :status)
        AND (
            :source IS NULL OR :source = '' OR
            LOWER(COALESCE(l.source, '')) = LOWER(:source)
        )
    """)
    Page<LeadEntity> findAllFiltered(
            @Param("search") String search,
            @Param("status") LeadStatus status,
            @Param("source") String source,
            Pageable pageable
    );
}
