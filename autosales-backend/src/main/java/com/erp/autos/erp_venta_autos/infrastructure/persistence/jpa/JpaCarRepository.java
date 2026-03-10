package com.erp.autos.erp_venta_autos.infrastructure.persistence.jpa;

import com.erp.autos.erp_venta_autos.domain.dto.CarDetailDTO;
import com.erp.autos.erp_venta_autos.domain.enums.CarStatus;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.CarEntity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface JpaCarRepository extends JpaRepository<CarEntity, Integer> {
    @Query("""
        SELECT new com.erp.autos.erp_venta_autos.domain.dto.CarDetailDTO(
            c.id,
            c.model,
            c.year,
            c.vin,
            c.price,
            c.color,
            c.mileage,
            b.id,
            b.name,
            c.image,
            l.id,
            l.sede,
            c.status,
            c.soatNumber,
            c.soatExpiryDate,
            c.technicalReviewNumber,
            c.technicalReviewExpiryDate,
            c.prepCleaned,
            c.prepPhotosReady,
            c.prepInspected,
            c.prepAccessoriesChecked,
            c.prepReadyForSale
        )
        FROM CarEntity c
        JOIN c.brand b
        JOIN c.location l
        ORDER BY c.model ASC
    """)
    Page<CarDetailDTO> findAllCarDetails(Pageable pageable);

    @Query("""
        SELECT new com.erp.autos.erp_venta_autos.domain.dto.CarDetailDTO(
            c.id,
            c.model,
            c.year,
            c.vin,
            c.price,
            c.color,
            c.mileage,
            b.id,
            b.name,
            c.image,
            l.id,
            l.sede,
            c.status,
            c.soatNumber,
            c.soatExpiryDate,
            c.technicalReviewNumber,
            c.technicalReviewExpiryDate,
            c.prepCleaned,
            c.prepPhotosReady,
            c.prepInspected,
            c.prepAccessoriesChecked,
            c.prepReadyForSale
        )
        FROM CarEntity c
        JOIN c.brand b
        JOIN c.location l
        WHERE b.id = :brandId
        ORDER BY c.model ASC
    """)
    List<CarDetailDTO> findCarsByBrandId(@Param("brandId") Integer brandId);


    @Query("""
SELECT new com.erp.autos.erp_venta_autos.domain.dto.CarDetailDTO(
    c.id,
    c.model,
    c.year,
    c.vin,
    c.price,
    c.color,
    c.mileage,
    b.id,
    b.name,
    c.image,
    l.id,
    l.sede,
    c.status,
    c.soatNumber,
    c.soatExpiryDate,
    c.technicalReviewNumber,
    c.technicalReviewExpiryDate,
    c.prepCleaned,
    c.prepPhotosReady,
    c.prepInspected,
    c.prepAccessoriesChecked,
    c.prepReadyForSale
)
FROM CarEntity c
JOIN c.brand b
JOIN c.location l
WHERE l.id = :locationId
ORDER BY c.model ASC
""")
    Page<CarDetailDTO> findCarsByLocationId(
            @Param("locationId") Integer locationId,
            Pageable pageable
    );
    List<CarEntity> findByStatus(CarStatus status);


}
