package com.erp.autos.erp_venta_autos.infrastructure.mapper;

import com.erp.autos.erp_venta_autos.domain.model.Sale;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.CarEntity;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.CustomerEntity;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.QuoteEntity;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.SaleEntity;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.security.entity.UsuarioEntity;
import java.util.ArrayList;
import java.util.List;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-02-21T15:26:03-0500",
    comments = "version: 1.6.3, compiler: javac, environment: Java 23.0.1 (Oracle Corporation)"
)
@Component
public class SaleMapperImpl implements SaleMapper {

    @Override
    public Sale toModel(SaleEntity entity) {
        if ( entity == null ) {
            return null;
        }

        Sale sale = new Sale();

        sale.setCarId( entityCarId( entity ) );
        sale.setCustomerId( entityCustomerId( entity ) );
        Long id2 = entityUsuarioId( entity );
        if ( id2 != null ) {
            sale.setUsuarioId( id2.intValue() );
        }
        sale.setQuoteId( entityQuoteId( entity ) );
        sale.setId( entity.getId() );
        sale.setSaleDate( entity.getSaleDate() );
        sale.setTotalPrice( entity.getTotalPrice() );

        return sale;
    }

    @Override
    public SaleEntity toEntity(Sale model) {
        if ( model == null ) {
            return null;
        }

        SaleEntity.SaleEntityBuilder saleEntity = SaleEntity.builder();

        saleEntity.car( saleToCarEntity( model ) );
        saleEntity.customer( saleToCustomerEntity( model ) );
        saleEntity.usuario( saleToUsuarioEntity( model ) );
        saleEntity.quote( saleToQuoteEntity( model ) );
        saleEntity.id( model.getId() );
        saleEntity.saleDate( model.getSaleDate() );
        saleEntity.totalPrice( model.getTotalPrice() );

        return saleEntity.build();
    }

    @Override
    public List<Sale> toModelList(List<SaleEntity> entities) {
        if ( entities == null ) {
            return null;
        }

        List<Sale> list = new ArrayList<Sale>( entities.size() );
        for ( SaleEntity saleEntity : entities ) {
            list.add( toModel( saleEntity ) );
        }

        return list;
    }

    @Override
    public List<SaleEntity> toEntityList(List<Sale> models) {
        if ( models == null ) {
            return null;
        }

        List<SaleEntity> list = new ArrayList<SaleEntity>( models.size() );
        for ( Sale sale : models ) {
            list.add( toEntity( sale ) );
        }

        return list;
    }

    private Integer entityCarId(SaleEntity saleEntity) {
        CarEntity car = saleEntity.getCar();
        if ( car == null ) {
            return null;
        }
        return car.getId();
    }

    private Integer entityCustomerId(SaleEntity saleEntity) {
        CustomerEntity customer = saleEntity.getCustomer();
        if ( customer == null ) {
            return null;
        }
        return customer.getId();
    }

    private Long entityUsuarioId(SaleEntity saleEntity) {
        UsuarioEntity usuario = saleEntity.getUsuario();
        if ( usuario == null ) {
            return null;
        }
        return usuario.getId();
    }

    private Long entityQuoteId(SaleEntity saleEntity) {
        QuoteEntity quote = saleEntity.getQuote();
        if ( quote == null ) {
            return null;
        }
        return quote.getId();
    }

    protected CarEntity saleToCarEntity(Sale sale) {
        if ( sale == null ) {
            return null;
        }

        CarEntity.CarEntityBuilder carEntity = CarEntity.builder();

        carEntity.id( sale.getCarId() );

        return carEntity.build();
    }

    protected CustomerEntity saleToCustomerEntity(Sale sale) {
        if ( sale == null ) {
            return null;
        }

        CustomerEntity.CustomerEntityBuilder customerEntity = CustomerEntity.builder();

        customerEntity.id( sale.getCustomerId() );

        return customerEntity.build();
    }

    protected UsuarioEntity saleToUsuarioEntity(Sale sale) {
        if ( sale == null ) {
            return null;
        }

        UsuarioEntity.UsuarioEntityBuilder usuarioEntity = UsuarioEntity.builder();

        if ( sale.getUsuarioId() != null ) {
            usuarioEntity.id( sale.getUsuarioId().longValue() );
        }

        return usuarioEntity.build();
    }

    protected QuoteEntity saleToQuoteEntity(Sale sale) {
        if ( sale == null ) {
            return null;
        }

        QuoteEntity.QuoteEntityBuilder quoteEntity = QuoteEntity.builder();

        quoteEntity.id( sale.getQuoteId() );

        return quoteEntity.build();
    }
}
