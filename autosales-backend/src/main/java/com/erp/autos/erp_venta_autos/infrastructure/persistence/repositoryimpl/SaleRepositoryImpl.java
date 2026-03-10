package com.erp.autos.erp_venta_autos.infrastructure.persistence.repositoryimpl;

import com.erp.autos.erp_venta_autos.domain.dto.SaleDetailDTO;
import com.erp.autos.erp_venta_autos.domain.model.Sale;
import com.erp.autos.erp_venta_autos.domain.repository.SaleRepository;
import com.erp.autos.erp_venta_autos.infrastructure.mapper.SaleMapper;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.SaleEntity;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.jpa.JpaSaleRepository;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.specification.SaleSpecification;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
@RequiredArgsConstructor
public class SaleRepositoryImpl implements SaleRepository {

    private final JpaSaleRepository jpaSaleRepository;
    private final SaleMapper saleMapper;

    @Override
    public List<Sale> findAll() {
        return saleMapper.toModelList(jpaSaleRepository.findAll());
    }

    @Override
    public Optional<Sale> findById(Integer id) {
        return jpaSaleRepository.findById(id).map(saleMapper::toModel);
    }

    @Override
    public Sale save(Sale sale) {
        return saleMapper.toModel(jpaSaleRepository.save(saleMapper.toEntity(sale)));
    }

    @Override
    public boolean existsByQuoteId(Long quoteId) {
        if (quoteId == null) {
            return false;
        }
        return jpaSaleRepository.existsByQuote_Id(quoteId);
    }

    @Override
    public void deleteById(Integer id) {
        jpaSaleRepository.deleteById(id);
    }

    @Override
    public Page<SaleDetailDTO> findAllSaleDetailsFiltered(
            Integer customerId,
            String customerName,
            Integer brandId,
            Integer usuarioId,
            LocalDateTime startDate,
            LocalDateTime endDate,
            Pageable pageable
    ) {
        Specification<SaleEntity> spec = Specification
                .where(SaleSpecification.hasCustomer(customerId))
                .and(SaleSpecification.hasCustomerName(customerName))
                .and(SaleSpecification.hasBrand(brandId))
                .and(SaleSpecification.hasUsuario(usuarioId))
                .and(SaleSpecification.dateAfter(startDate))
                .and(SaleSpecification.dateBefore(endDate));

        return jpaSaleRepository.findAll(spec, pageable)
                .map(sale -> new SaleDetailDTO(
                        sale.getId(),
                        sale.getCustomer().getId(),
                        sale.getCustomer().getLastname()+ ", " + sale.getCustomer().getName(), // 👈 full name
                        sale.getCar().getBrand().getId(),
                        sale.getCar().getBrand().getName(),
                        sale.getCar().getId(),
                        sale.getCar().getModel(),
                        sale.getCar().getYear(),
                        sale.getUsuario().getId(),
                        sale.getUsuario().getUsername(),
                        sale.getTotalPrice(),
                        sale.getSaleDate()
                ));
    }

}

