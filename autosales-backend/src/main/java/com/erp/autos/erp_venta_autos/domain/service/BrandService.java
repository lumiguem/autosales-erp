package com.erp.autos.erp_venta_autos.domain.service;


import com.erp.autos.erp_venta_autos.domain.model.Brand;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface BrandService {
    List<Brand> getAllBrands();
    Page<Brand> getAllBrands(Pageable pageable);
    Brand getBrandById(Integer id);
    Brand createBrand(Brand brand);
    Brand updateBrand(Integer id, Brand brand);
    void deleteBrand(Integer id);
}
