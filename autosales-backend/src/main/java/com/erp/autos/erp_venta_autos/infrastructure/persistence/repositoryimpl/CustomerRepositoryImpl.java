package com.erp.autos.erp_venta_autos.infrastructure.persistence.repositoryimpl;

import com.erp.autos.erp_venta_autos.domain.model.Customer;
import com.erp.autos.erp_venta_autos.domain.repository.CustomerRepository;
import com.erp.autos.erp_venta_autos.infrastructure.mapper.CustomerMapper;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.CustomerEntity;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.jpa.JpaCustomerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Repository
@RequiredArgsConstructor
public class CustomerRepositoryImpl implements CustomerRepository {

    private final JpaCustomerRepository jpaCustomerRepository;
    private final CustomerMapper customerMapper;

    @Override
    public List<Customer> findAll() {
        return jpaCustomerRepository.findAll()
                .stream()
                .map(customerMapper::toModel)
                .toList();
    }

    @Override
    public Page<Customer> findAll(Pageable pageable) {
        return jpaCustomerRepository.findAll(pageable)
                .map(customerMapper::toModel);
    }

    @Override
    public Optional<Customer> findById(Integer id) {
        return jpaCustomerRepository.findById(id).map(customerMapper::toModel);
    }

    @Override
    public Optional<Customer> findByDni(String dni) {
        return jpaCustomerRepository.findByDni(dni).map(customerMapper::toModel);
    }

    @Override
    public List<Customer> searchByName(String name) {
        List<CustomerEntity> entities = jpaCustomerRepository
                .findByNameContainingIgnoreCaseOrLastnameContainingIgnoreCase(name, name);

        return entities.stream()
                .map(entity -> new Customer(
                        entity.getId(),
                        entity.getName(),
                        entity.getLastname(),
                        entity.getDni(),
                        entity.getEmail(),
                        entity.getPhone(),
                        entity.getAddress(),
                        entity.getCompany()
                ))
                .collect(Collectors.toList());
    }

    @Override
    public Customer save(Customer customer) {
        return customerMapper.toModel(jpaCustomerRepository.save(customerMapper.toEntity(customer)));
    }

    @Override
    public void deleteById(Integer id) {
        jpaCustomerRepository.deleteById(id);
    }

}

