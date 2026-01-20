import React from 'react';
import { MapPin, Car as CarIcon, ArrowRight, Building2 } from 'lucide-react';
import type { Location, Car } from '../types';

interface BranchesViewProps {
    locations: Location[];
    cars: Car[];
    onSelectLocation: (locationId: number) => void;
}

export const BranchesView: React.FC<BranchesViewProps> = ({ locations, cars, onSelectLocation }) => {

    const getLocationStats = (locationId: number) => {
        const locationCars = cars.filter(c => (c.locationId === locationId) || (c.location?.id === locationId));
        const totalValue = locationCars.reduce((sum, car) => sum + car.price, 0);
        return {
            count: locationCars.length,
            value: totalValue
        };
    };

    return (
        <div className="animate-fade-in">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                    <Building2 className="text-blue-600" />
                    Sedes y Sucursales
                </h2>
                <p className="text-slate-500 mt-1">Selecciona una sede para gestionar su inventario específico.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {locations.map(location => {
                    const stats = getLocationStats(location.id);

                    return (
                        <div
                            key={location.id}
                            onClick={() => onSelectLocation(location.id)}
                            className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition cursor-pointer group relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Building2 size={100} />
                            </div>

                            <div className="relative z-10">
                                <div className="h-12 w-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                    <MapPin size={24} />
                                </div>

                                <h3 className="text-xl font-bold text-slate-800 mb-2">{location.sede}</h3>

                                <div className="space-y-1 text-sm text-slate-500 mb-6">
                                    <p>{location.direccion}</p>
                                    <p>{location.distrito}</p>
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                                    <div className="flex flex-col">
                                        <span className="text-xs font-semibold text-slate-400 uppercase">Inventario</span>
                                        <span className="font-bold text-slate-700 flex items-center gap-1">
                      <CarIcon size={14} />
                                            {stats.count} vehículos
                    </span>
                                    </div>

                                    <div className="flex flex-col text-right">
                                        <span className="text-xs font-semibold text-slate-400 uppercase">Valor Total</span>
                                        <span className="font-bold text-slate-700">
                      ${stats.value.toLocaleString()}
                    </span>
                                    </div>
                                </div>

                                <div className="mt-4 flex items-center text-blue-600 font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                                    Ver Inventario <ArrowRight size={16} className="ml-1" />
                                </div>
                            </div>
                        </div>
                    );
                })}

                {/* Add New Branch Placeholder Card */}
                <div className="bg-slate-50 rounded-xl border border-slate-200 border-dashed p-6 flex flex-col items-center justify-center text-slate-400 hover:bg-slate-100 hover:border-slate-300 transition cursor-not-allowed min-h-[280px]">
                    <Building2 size={48} className="mb-4 opacity-50" />
                    <p className="font-medium">Nueva Sede</p>
                    <p className="text-xs text-center mt-1">Contacte al administrador para registrar nuevas sucursales.</p>
                </div>
            </div>
        </div>
    );
};