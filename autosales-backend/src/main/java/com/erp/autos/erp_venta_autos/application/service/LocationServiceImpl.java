package com.erp.autos.erp_venta_autos.application.service;

import com.erp.autos.erp_venta_autos.domain.model.Location;
import com.erp.autos.erp_venta_autos.domain.repository.LocationRepository;
import com.erp.autos.erp_venta_autos.domain.service.LocationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LocationServiceImpl implements LocationService {
    private final LocationRepository locationRepository;

    @Override
    public List<Location> getAllLocations(){
         return locationRepository.findAll();
     }

    @Override
    public Location getLocationById(Integer id) {
        return locationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Location not found"));
    }

    @Override
    public Location createLocation(Location location) {
        return locationRepository.save(location);
    }

    @Override
    public Location updateLocation(Integer id, Location location) {
        Location existing =  getLocationById(id);
        existing.setSede(location.getSede());
        existing.setDireccion(location.getDireccion());
        existing.setDireccion(location.getDireccion());
        return null;
    }

    @Override
    public void deleteLocation(Integer id) {
        locationRepository.deleteById(id);
    }
}
