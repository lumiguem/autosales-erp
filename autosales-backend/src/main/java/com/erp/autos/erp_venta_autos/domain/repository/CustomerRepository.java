package com.erp.autos.erp_venta_autos.domain.repository;

import com.erp.autos.erp_venta_autos.domain.model.Customer;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;
import java.util.Optional;

public interface CustomerRepository {
    List<Customer> findAll();
    Page<Customer> findAll(Pageable pageable);
    Optional<Customer> findById(Integer id);
    Optional<Customer> findByDni(String dni);
    Customer save(Customer customer);
    void deleteById(Integer id);
    List<Customer> searchByName(String name);

}

