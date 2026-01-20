import React from 'react';
import {
    Building2, Car as CarIcon, DollarSign, TrendingUp, Activity, BarChart3, AlertCircle
} from 'lucide-react';
import { CarStatus, type Car } from '../types';
import { MOCK_LOCATIONS, getBrandName, getLocationName } from '../data/mockData';

interface DashboardViewProps {
    cars: Car[];
    onViewInventoryWithFilter: (locationId: number) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ cars, onViewInventoryWithFilter }) => {
    // Dashboard Metrics
    const totalCars = cars.length;
    const availableCars = cars.filter(v => v.status === CarStatus.DISPONIBLE).length;
    const soldCars = cars.filter(v => v.status === CarStatus.VENDIDO).length;
    const maintenanceCars = cars.filter(v => v.status === CarStatus.MANTENIMIENTO).length;
    const inventoryValue = cars
        .filter(v => v.status === CarStatus.DISPONIBLE)
        .reduce((acc, curr) => acc + curr.price, 0);

    return (
        <div className="animate-fade-in space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center">
                    <div className="p-4 bg-blue-50 text-blue-600 rounded-full mr-4">
                        <CarIcon size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500 font-medium">Total Flota</p>
                        <h3 className="text-2xl font-bold text-slate-800">{totalCars}</h3>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center">
                    <div className="p-4 bg-green-50 text-green-600 rounded-full mr-4">
                        <DollarSign size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500 font-medium">Valor Disponible</p>
                        <h3 className="text-2xl font-bold text-slate-800">${inventoryValue.toLocaleString()}</h3>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center">
                    <div className="p-4 bg-purple-50 text-purple-600 rounded-full mr-4">
                        <TrendingUp size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500 font-medium">Vendidos</p>
                        <h3 className="text-2xl font-bold text-slate-800">{soldCars}</h3>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center">
                    <div className="p-4 bg-orange-50 text-orange-600 rounded-full mr-4">
                        <Activity size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500 font-medium">Mantenimiento</p>
                        <h3 className="text-2xl font-bold text-slate-800">{maintenanceCars}</h3>
                    </div>
                </div>
            </div>

            {/* Charts Area */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Location Distribution */}
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-slate-800 flex items-center">
                            <Building2 size={18} className="mr-2 text-slate-500" />
                            Inventario por Sede
                        </h3>
                    </div>
                    <div className="space-y-4">
                        {MOCK_LOCATIONS.map(location => {
                            const count = cars.filter(v => v.locationId === location.id).length;
                            const percentage = totalCars > 0 ? (count / totalCars) * 100 : 0;
                            return (
                                <div key={location.id}>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="text-slate-600 font-medium">{location.sede}</span>
                                        <span className="text-slate-500">{count} vehículos</span>
                                    </div>
                                    <div className="w-full bg-slate-100 rounded-full h-2.5">
                                        <div
                                            className="bg-blue-600 h-2.5 rounded-full transition-all duration-500"
                                            style={{ width: `${percentage}%` }}
                                        ></div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Status Summary */}
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-slate-800 flex items-center">
                            <BarChart3 size={18} className="mr-2 text-slate-500" />
                            Estado de la Flota
                        </h3>
                    </div>
                    <div className="space-y-4">
                        {Object.values(CarStatus).map(status => {
                            const count = cars.filter(v => v.status === status).length;
                            const percentage = totalCars > 0 ? (count / totalCars) * 100 : 0;
                            let colorClass = 'bg-slate-400';
                            if (status === CarStatus.DISPONIBLE) colorClass = 'bg-green-500';
                            if (status === CarStatus.RESERVADO) colorClass = 'bg-yellow-500';
                            if (status === CarStatus.MANTENIMIENTO) colorClass = 'bg-red-500';
                            if (status === CarStatus.VENDIDO) colorClass = 'bg-indigo-500';

                            return (
                                <div key={status} className="flex items-center">
                                    <div className={`w-3 h-3 rounded-full mr-3 ${colorClass}`}></div>
                                    <div className="flex-1">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-slate-600">{status}</span>
                                            <span className="text-slate-800 font-semibold">{count}</span>
                                        </div>
                                        <div className="w-full bg-slate-100 rounded-full h-1.5 mt-1">
                                            <div
                                                className={`h-1.5 rounded-full ${colorClass} transition-all duration-500`}
                                                style={{ width: `${percentage}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>

            {/* Recent Maintenance Alert Table */}
            {maintenanceCars > 0 && (
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-slate-100">
                        <h3 className="font-bold text-slate-800 flex items-center text-red-600">
                            <AlertCircle size={18} className="mr-2" />
                            Atención Requerida: Vehículos en Mantenimiento
                        </h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-slate-50 text-slate-500 font-medium">
                            <tr>
                                <th className="px-6 py-3">Vehículo</th>
                                <th className="px-6 py-3">Sede</th>
                                <th className="px-6 py-3">Acción</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                            {cars.filter(v => v.status === CarStatus.MANTENIMIENTO).map(car => (
                                <tr key={car.id} className="hover:bg-slate-50">
                                    <td className="px-6 py-4 font-medium text-slate-800">
                                        {getBrandName(car.brandId)} {car.model}
                                        <span className="text-slate-400 font-normal block text-xs">VIN: {car.vin}</span>
                                    </td>
                                    <td className="px-6 py-4 text-slate-600">{getLocationName(car.locationId)}</td>
                                    <td className="px-6 py-4">
                                        <button
                                            onClick={() => onViewInventoryWithFilter(car.locationId)}
                                            className="text-blue-600 hover:underline"
                                        >
                                            Ver en Inventario
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};