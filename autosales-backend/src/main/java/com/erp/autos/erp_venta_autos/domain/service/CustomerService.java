package com.erp.autos.erp_venta_autos.domain.service;


import com.erp.autos.erp_venta_autos.domain.model.Customer;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;
import java.util.Optional;

public interface CustomerService {
    List<Customer> getAllCustomers();
    Page<Customer> getAllCustomers(Pageable pageable); // lista paginada
    Optional<Customer> getCustomerById(Integer id);
    Customer createCustomer(Customer customer);
    Customer updateCustomer(Integer id, Customer customer);
    void deleteCustomer(Integer id);
    List<Customer> searchCustomersByName(String name);

}

