import React, { useState, useEffect } from 'react';
import { Plus, Pencil, X, Save, ImageIcon } from 'lucide-react';
import { CarStatus, type Car } from '../types';
import {brandService} from "../services/brandService.ts";
import {locationService} from "../services/locationService.ts";
import { formatEnumLabel } from '../utils/formatters';

interface CarFormModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (formData: Partial<Car>, mode: 'create' | 'edit') => void;
    initialData: Partial<Car>;
    mode: 'create' | 'edit';
}

export const CarFormModal: React.FC<CarFormModalProps> = ({ isOpen, onClose, onSubmit, initialData, mode }) => {
    const [formData, setFormData] = useState<Partial<Car>>(initialData);

    const [brands, setBrands] = useState<any[]>([]);
    const [locations, setLocations] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    // Load brands and locations from API
    useEffect(() => {
        if (!isOpen) return;

        const fetchData = async () => {
            try {
                setLoading(true);

                const [brandsRes, locationsRes] = await Promise.all([
                    brandService.getAll(),
                    locationService.getAll()
                ]);

                setBrands(brandsRes);
                setLocations(locationsRes);
            } catch (error) {
                console.error("Error loading form data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [isOpen]);

    // Reset form when modal opens or initialData changes
    useEffect(() => {
        if (mode === "create") {
            setFormData({
                status: CarStatus.DISPONIBLE,
                price: 0,
                mileage: 0,
            });
        } else {
            setFormData(initialData);
        }
    }, [initialData, isOpen, mode]);


    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // 🔒 Limpieza final del payload
        const payload: Partial<Car> = {
            model: formData.model,
            year: formData.year,
            vin: formData.vin,
            price: formData.price,
            color: formData.color,
            mileage: Number(formData.mileage) || 0,
            brandId: formData.brandId,
            locationId: formData.locationId,
            status: formData.status,
            image: formData.image
        };

        onSubmit(payload, mode);
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden max-h-[90vh] flex flex-col">

                {/* Header */}
                <div className="bg-slate-50 border-b border-slate-200 p-6 flex justify-between items-center">
                    <h3 className="text-xl font-bold text-slate-800 flex items-center">
                        {mode === 'create' ? <Plus className="mr-2 text-blue-600" /> : <Pencil className="mr-2 text-blue-600" />}
                        {mode === 'create' ? 'Agregar Nuevo Vehículo' : 'Editar Información del Vehículo'}
                    </h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition">
                        <X size={24} />
                    </button>
                </div>

                {/* Loading form */}
                {loading ? (
                    <div className="p-6 text-center text-slate-500">Cargando datos...</div>
                ) : (
                    <form onSubmit={handleSubmit} className="p-6 overflow-y-auto">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                            {/* Brand */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Marca</label>
                                <select
                                    required
                                    value={formData.brandId || ''}
                                    onChange={(e) => setFormData({...formData, brandId: Number(e.target.value)})}
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                >
                                    <option value="" disabled>Seleccionar Marca</option>
                                    {brands.map(b => (
                                        <option key={b.id} value={b.id}>{b.name}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Model */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Modelo</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.model || ''}
                                    onChange={(e) => setFormData({...formData, model: e.target.value})}
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    placeholder="Ej. Corolla"
                                />
                            </div>

                            {/* VIN */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">VIN</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.vin || ''}
                                    onChange={(e) => setFormData({...formData, vin: e.target.value})}
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none uppercase"
                                    placeholder="17 Dígitos"
                                />
                            </div>

                            {/* Year & Color */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Año</label>
                                    <input
                                        type="number"
                                        required
                                        min="1990"
                                        max={new Date().getFullYear() + 1}
                                        value={formData.year || ''}
                                        onChange={(e) => setFormData({...formData, year: parseInt(e.target.value)})}
                                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Color</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.color || ''}
                                        onChange={(e) => setFormData({...formData, color: e.target.value})}
                                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                        placeholder="Ej. Rojo"
                                    />
                                </div>
                            </div>

                            {/* Price */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Precio ($)</label>
                                <input
                                    type="number"
                                    required
                                    min="0"
                                    value={formData.price || 0}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            price: Number(e.target.value)
                                        })
                                    }
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                />
                            </div>

                            {/* Mileage */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Kilometraje (km)</label>
                                <input
                                    type="number"
                                    required
                                    min="0"
                                    value={formData.mileage || 0}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            mileage: e.target.value === "" ? 0 : Number(e.target.value)
                                        })
                                    }
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                />
                            </div>

                            {/* Location */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Sede</label>
                                <select
                                    required
                                    value={formData.locationId || ''}
                                    onChange={(e) => setFormData({...formData, locationId: Number(e.target.value)})}
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                >
                                    <option value="" disabled>Seleccionar Sede</option>
                                    {locations.map(l => (
                                        <option key={l.id} value={l.id}>{l.sede}</option>
                                    ))}
                                </select>
                            </div>

                        </div>

                        {/* Image & Status */}
                        <div className="col-span-1 md:col-span-2 space-y-4 mt-4">

                            {/* Image */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">URL de Imagen</label>
                                <div className="flex gap-2">
                                    <input
                                        type="url"
                                        required
                                        value={formData.image || ''}
                                        onChange={(e) =>
                                            setFormData({ ...formData, image: e.target.value })
                                        }
                                        className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                                        placeholder="https://..."
                                    />
                                    <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center border border-slate-200 overflow-hidden">
                                        {formData.image ? (
                                            <img
                                                src={formData.image}
                                                className="w-full h-full object-cover"
                                                alt="Preview"
                                            />
                                        ) : (
                                            <ImageIcon size={20} className="text-slate-400" />
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Status */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Estado del Vehículo</label>
                                <div className="flex gap-4">
                                    {Object.values(CarStatus).map(status => (
                                        <label key={status} className="flex items-center cursor-pointer">
                                            <input
                                                type="radio"
                                                name="status"
                                                value={status}
                                                checked={formData.status === status}
                                                onChange={(e) =>
                                                    setFormData({ ...formData, status: e.target.value as CarStatus })
                                                }
                                                className="mr-2 text-blue-600"
                                            />
                                            <span className="text-sm text-slate-700">{formatEnumLabel(status)}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                        </div>

                        {/* Footer */}
                        <div className="mt-8 flex justify-end gap-3 pt-6 border-t border-slate-100">
                            <button
                                type="button"
                                onClick={onClose}
                                className="px-6 py-2.5 text-slate-600 hover:bg-slate-100 rounded-lg transition font-medium"
                            >
                                Cancelar
                            </button>
                            <button
                                type="submit"
                                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition shadow-md font-medium flex items-center"
                            >
                                <Save size={18} className="mr-2" />
                                {mode === 'create' ? 'Guardar Vehículo' : 'Guardar Cambios'}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};
