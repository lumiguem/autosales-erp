package com.erp.autos.erp_venta_autos.domain.service;

import com.erp.autos.erp_venta_autos.domain.model.Location;

import java.util.List;

public interface LocationService {
    List<Location> getAllLocations();
    Location getLocationById(Integer id);
    Location createLocation(Location location);
    Location updateLocation(Integer id, Location location);
    void deleteLocation(Integer id);
}
