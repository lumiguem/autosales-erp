package com.erp.autos.erp_venta_autos.infrastructure.persistence.specification;

import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.SaleEntity;
import org.springframework.data.jpa.domain.Specification;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class SaleSpecification {

    public static Specification<SaleEntity> hasCustomer(Integer customerId) {
        return (root, query, cb) ->
                customerId == null
                        ? cb.conjunction()
                        : cb.equal(root.get("customer").get("id"), customerId);
    }

    public static Specification<SaleEntity> hasCustomerName(String customerName) {
        return (root, query, cb) -> {
            if (customerName == null || customerName.isBlank()) {
                return cb.conjunction();
            }

            String searchTerm = "%" + customerName.toLowerCase() + "%";

            // name + lastname
            var nameLastname = cb.concat(
                    cb.concat(cb.lower(root.get("customer").get("name")), " "),
                    cb.lower(root.get("customer").get("lastname"))
            );

            // lastname + name
            var lastnameName = cb.concat(
                    cb.concat(cb.lower(root.get("customer").get("lastname")), " "),
                    cb.lower(root.get("customer").get("name"))
            );

            return cb.or(
                    cb.like(nameLastname, searchTerm),
                    cb.like(lastnameName, searchTerm)
            );
        };
    }

    public static Specification<SaleEntity> hasBrand(Integer brandId) {
        return (root, query, cb) ->
                brandId == null
                        ? cb.conjunction()
                        : cb.equal(root.get("car").get("brand").get("id"), brandId);
    }

    public static Specification<SaleEntity> hasUsuario(Integer usuarioId) {
        return (root, query, cb) ->
                usuarioId == null
                        ? cb.conjunction()
                        : cb.equal(root.get("usuario").get("id"), usuarioId);
    }

    public static Specification<SaleEntity> dateAfter(LocalDateTime startDate) {
        return (root, query, cb) ->
                startDate == null
                        ? cb.conjunction()
                        : cb.greaterThanOrEqualTo(root.get("saleDate"), startDate);
    }

    public static Specification<SaleEntity> dateBefore(LocalDateTime endDate) {
        return (root, query, cb) ->
                endDate == null
                        ? cb.conjunction()
                        : cb.lessThanOrEqualTo(root.get("saleDate"), endDate);
    }

}
