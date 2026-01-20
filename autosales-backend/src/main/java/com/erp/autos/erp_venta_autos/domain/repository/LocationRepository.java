package com.erp.autos.erp_venta_autos.domain.repository;

import com.erp.autos.erp_venta_autos.domain.model.Location;
import java.util.List;
import java.util.Optional;

public interface LocationRepository {
    List<Location>findAll();
    Optional<Location> findById(Integer id);
    Location save(Location location);
    void deleteById(Integer id);
}
