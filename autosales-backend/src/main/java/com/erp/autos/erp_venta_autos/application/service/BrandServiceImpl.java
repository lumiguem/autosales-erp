package com.erp.autos.erp_venta_autos.application.service;


import com.erp.autos.erp_venta_autos.domain.model.Brand;
import com.erp.autos.erp_venta_autos.domain.repository.BrandRepository;
import com.erp.autos.erp_venta_autos.domain.service.BrandService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BrandServiceImpl implements BrandService {

    private final BrandRepository brandRepository;

    @Override
    public List<Brand> getAllBrands() {

        return brandRepository.findAll();
    }

    @Override
    public Page<Brand> getAllBrands(Pageable pageable){
        return brandRepository.findAll(pageable);
    }
    @Override
    public Brand getBrandById(Integer id) {
        return brandRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Brand not found"));
    }

    @Override
    public Brand createBrand(Brand brand) {
        return brandRepository.save(brand);
    }

    @Override
    public Brand updateBrand(Integer id, Brand brand) {
        Brand existing = getBrandById(id);
        existing.setName(brand.getName());
        return brandRepository.save(existing);
    }

    @Override
    public void deleteBrand(Integer id) {
        brandRepository.deleteById(id);
    }
}
