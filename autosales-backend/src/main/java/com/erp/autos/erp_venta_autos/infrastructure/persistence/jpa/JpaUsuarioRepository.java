package com.erp.autos.erp_venta_autos.infrastructure.persistence.jpa;

import com.erp.autos.erp_venta_autos.infrastructure.persistence.security.entity.UsuarioEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface JpaUsuarioRepository extends JpaRepository<UsuarioEntity, Long> {
    Optional<UsuarioEntity> findByUsername(String username);
}
