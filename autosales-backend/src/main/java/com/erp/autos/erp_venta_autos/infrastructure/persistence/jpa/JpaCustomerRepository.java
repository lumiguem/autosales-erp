package com.erp.autos.erp_venta_autos.infrastructure.persistence.jpa;

import com.erp.autos.erp_venta_autos.domain.model.Customer;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.CustomerEntity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface JpaCustomerRepository extends JpaRepository<CustomerEntity, Integer> {
    List<CustomerEntity> findByNameContainingIgnoreCaseOrLastnameContainingIgnoreCase(String name, String lastname);
    java.util.Optional<CustomerEntity> findByDni(String dni);

}
