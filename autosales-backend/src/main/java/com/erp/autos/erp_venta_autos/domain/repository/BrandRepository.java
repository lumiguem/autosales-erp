package com.erp.autos.erp_venta_autos.domain.repository;

import com.erp.autos.erp_venta_autos.domain.model.Brand;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;
import java.util.Optional;

public interface BrandRepository {
    List<Brand> findAll();
    Page<Brand> findAll(Pageable pageable);
    Optional<Brand> findById(Integer id);
    Brand save(Brand brand);
    void deleteById(Integer id);
}
