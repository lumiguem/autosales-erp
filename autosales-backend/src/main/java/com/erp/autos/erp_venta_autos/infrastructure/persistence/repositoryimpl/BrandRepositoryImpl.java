package com.erp.autos.erp_venta_autos.infrastructure.persistence.repositoryimpl;

import com.erp.autos.erp_venta_autos.domain.model.Brand;
import com.erp.autos.erp_venta_autos.domain.repository.BrandRepository;
import com.erp.autos.erp_venta_autos.infrastructure.mapper.BrandMapper;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.jpa.JpaBrandRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
@RequiredArgsConstructor
public class BrandRepositoryImpl implements BrandRepository {

    private final JpaBrandRepository jpaBrandRepository;
    private final BrandMapper brandMapper;

    @Override
    public List<Brand> findAll() {
        return jpaBrandRepository.findAll()
                .stream()
                .map(brandMapper::toDomain)
                .toList();
    }

    @Override
    public Page<Brand> findAll(Pageable pageable) {
        return jpaBrandRepository.findAll(pageable)
                .map(brandMapper::toDomain);
    }


    @Override
    public Optional<Brand> findById(Integer id) {
        return jpaBrandRepository.findById(id)
                .map(brandMapper::toDomain);
    }

    @Override
    public Brand save(Brand brand) {
        var saved = jpaBrandRepository.save(brandMapper.toEntity(brand));
        return brandMapper.toDomain(saved);
    }

    @Override
    public void deleteById(Integer id) {
        jpaBrandRepository.deleteById(id);
    }
}
