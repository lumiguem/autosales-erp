import React, { useState, useEffect } from 'react';
import type { Car, Location } from '../types';
import { locationService } from '../services/locationService';

interface TransferModalProps {
    isOpen: boolean;
    onClose: () => void;
    car: Car | null;
    onTransfer: (carId: number, targetLocationId: number) => void;
}

export const TransferModal: React.FC<TransferModalProps> = ({ isOpen, onClose, car, onTransfer }) => {

    const [locations, setLocations] = useState<Location[]>([]);
    const [targetLocationId, setTargetLocationId] = useState<number | ''>('');
    const [loadingLocations, setLoadingLocations] = useState(true);

    // Cargar sedes reales del backend
    useEffect(() => {
        if (!isOpen) return;

        const fetchLocations = async () => {
            try {
                setLoadingLocations(true);
                const data = await locationService.getAll();
                setLocations(data);
            } catch (e) {
                console.error("Error al obtener sedes:", e);
            } finally {
                setLoadingLocations(false);
            }
        };

        fetchLocations();
    }, [isOpen]);

    if (!isOpen || !car) return null;

    // Buscar nombre de la sede actual desde backend
    const currentLocation = locations.find(l => l.id === car.locationId);

    const handleConfirm = () => {
        if (targetLocationId) {
            onTransfer(car.id, Number(targetLocationId));
            setTargetLocationId('');
            onClose();
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6">

                <h3 className="text-xl font-bold text-slate-900 mb-4">Transferir Vehículo</h3>

                <div className="bg-slate-50 p-4 rounded-lg mb-6 border border-slate-200 flex items-center">
                    <img src={car.image} className="w-16 h-16 object-cover rounded-md mr-4" alt="" />
                    <div>
                        {/* Nombre de marca tomado del backend */}
                        <p className="font-bold text-slate-800">{car.brandName} {car.model}</p>

                        {/* Sede actual obtenida del backend */}
                        <p className="text-sm text-slate-500">
                            Ubicación actual: {currentLocation?.sede ?? "Cargando..."}
                        </p>
                    </div>
                </div>

                <div className="mb-6">
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                        Seleccionar Sede Destino
                    </label>

                    {loadingLocations ? (
                        <p className="text-sm text-slate-500">Cargando sedes...</p>
                    ) : (
                        <select
                            value={targetLocationId}
                            onChange={(e) => setTargetLocationId(Number(e.target.value))}
                            className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        >
                            <option value="">-- Seleccionar --</option>

                            {locations
                                .filter(l => l.id !== car.locationId)
                                .map(l => (
                                    <option key={l.id} value={l.id}>
                                        {l.sede}
                                    </option>
                                ))}

                        </select>
                    )}
                </div>

                <div className="flex justify-end gap-3">
                    <button
                        onClick={() => {
                            setTargetLocationId('');
                            onClose();
                        }}
                        className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition"
                    >
                        Cancelar
                    </button>

                    <button
                        onClick={handleConfirm}
                        disabled={!targetLocationId}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Confirmar Transferencia
                    </button>
                </div>

            </div>
        </div>
    );
};
