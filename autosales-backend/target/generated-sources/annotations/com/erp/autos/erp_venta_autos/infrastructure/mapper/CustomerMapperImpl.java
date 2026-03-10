package com.erp.autos.erp_venta_autos.infrastructure.mapper;

import com.erp.autos.erp_venta_autos.domain.model.Customer;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.CustomerEntity;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-02-21T15:26:03-0500",
    comments = "version: 1.6.3, compiler: javac, environment: Java 23.0.1 (Oracle Corporation)"
)
@Component
public class CustomerMapperImpl implements CustomerMapper {

    @Override
    public Customer toModel(CustomerEntity entity) {
        if ( entity == null ) {
            return null;
        }

        Customer.CustomerBuilder customer = Customer.builder();

        customer.lastname( entity.getLastname() );
        customer.dni( entity.getDni() );
        customer.company( entity.getCompany() );
        customer.id( entity.getId() );
        customer.name( entity.getName() );
        customer.phone( entity.getPhone() );
        customer.email( entity.getEmail() );
        customer.address( entity.getAddress() );

        return customer.build();
    }

    @Override
    public CustomerEntity toEntity(Customer model) {
        if ( model == null ) {
            return null;
        }

        CustomerEntity.CustomerEntityBuilder customerEntity = CustomerEntity.builder();

        customerEntity.lastname( model.getLastname() );
        customerEntity.dni( model.getDni() );
        customerEntity.company( model.getCompany() );
        customerEntity.id( model.getId() );
        customerEntity.name( model.getName() );
        customerEntity.phone( model.getPhone() );
        customerEntity.email( model.getEmail() );
        customerEntity.address( model.getAddress() );

        return customerEntity.build();
    }
}
