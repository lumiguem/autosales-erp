import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { customerService } from "../services/customerService.ts";
import { carService } from "../services/carService.ts";
import { saleService } from "../services/saleService.ts";
import { authService } from "../services/authService.ts";
import type { Customer, Car } from "../types.ts";
import {brandService} from "../services/brandService.ts";

interface Props {
    onClose: () => void;
    onSaved: () => void;
}

export function NewSaleModal({ onClose, onSaved }: Props) {
    const currentUserId = authService.getCurrentUserId();
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [cars, setCars] = useState<Car[]>([]);
    const [customerId, setCustomerId] = useState<number>();
    const [carId, setCarId] = useState<number>();
    const [price, setPrice] = useState<number>(0);
    const [saving, setSaving] = useState(false);
    const [customerSearch, setCustomerSearch] = useState("");
    const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
    const [brands, setBrands] = useState<any[]>([]);
    const [brandId, setBrandId] = useState<number>();

    const [showCustomerList, setShowCustomerList] = useState(false);




    const filteredCustomers = customers.filter(c =>
        `${c.name} ${c.lastname}`
            .toLowerCase()
            .includes(customerSearch.toLowerCase())
    );

    const filteredCars = cars.filter(c =>
        brandId ? c.brandId === brandId : true
    );


    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const [customersRes, carsRes, brandsRes] = await Promise.all([
            customerService.getAll(),
            carService.getAvailable(),
            brandService.getAll(),
        ]);

        setCustomers(customersRes);
        setCars(carsRes);
        setBrands(brandsRes);
    };

    const onCarChange = (id: number) => {
        const car = cars.find(c => c.id === id);
        setCarId(id);
        setPrice(car?.price || 0);
    };

    const saveSale = async () => {
        if (!customerId || !carId) return;
        if (!currentUserId) {
            alert("No se pudo identificar el usuario autenticado.");
            return;
        }

        setSaving(true);
        try {
            await saleService.create({
                saleDate: new Date().toISOString(),
                totalPrice: price,
                carId,
                customerId,
                usuarioId: currentUserId
            });

            onSaved();
            onClose();
        } finally {
            setSaving(false);
        }
    };


    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white w-full max-w-xl rounded-xl shadow-lg">

                {/* Header */}
                <div className="flex justify-between items-center px-6 py-4 border-b">
                    <h3 className="text-lg font-bold">Venta directa</h3>
                    <button onClick={onClose}><X /></button>
                </div>

                {/* Body */}
                <div className="p-6 space-y-4">
                    <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                        Este flujo es para ventas sin cotizacion previa.
                    </div>

                    {/* Cliente */}
                    <div className="relative">
                        <label className="text-sm font-medium">Cliente</label>

                        <input
                            type="text"
                            value={customerSearch}
                            onChange={e => {
                                const value = e.target.value;

                                setCustomerSearch(value);

                                if (!value) {
                                    setSelectedCustomer(null);
                                    setCustomerId(undefined);
                                    setShowCustomerList(false);
                                } else {
                                    setShowCustomerList(true);
                                }
                            }}

                            placeholder="Escriba nombre del cliente"
                            className="w-full mt-1 border rounded-lg px-3 py-2"
                        />

                        {showCustomerList && filteredCustomers.length > 0 && (
                            <div className="absolute z-10 w-full bg-white border rounded-lg mt-1 max-h-40 overflow-y-auto">
                                {filteredCustomers.map(c => (
                                    <div
                                        key={c.id}
                                        className="px-3 py-2 hover:bg-slate-100 cursor-pointer"
                                        onClick={() => {
                                            setCustomerId(c.id);
                                            setSelectedCustomer(c);
                                            setCustomerSearch(`${c.name} ${c.lastname}`);
                                            setShowCustomerList(false);

                                        }}


                                    >
                                        {c.name} {c.lastname}

                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {selectedCustomer && (
                        <div className="grid grid-cols-2 gap-3 text-sm bg-slate-50 p-4 rounded-lg">
                            <div><b>DNI:</b> {selectedCustomer.dni}</div>
                            <div><b>Teléfono:</b> {selectedCustomer.phone}</div>
                            <div><b>Email:</b> {selectedCustomer.email}</div>
                            <div><b>Empresa:</b> {selectedCustomer.company}</div>
                        </div>
                    )}
                    {/* Marca */}
                    <div>
                        <label className="text-sm font-medium">Marca</label>
                        <select
                            className="w-full mt-1 border rounded-lg px-3 py-2"
                            onChange={e => setBrandId(Number(e.target.value))}
                        >
                            <option>Seleccione marca</option>
                            {brands.map(b => (
                                <option key={b.id} value={b.id}>{b.name}</option>
                            ))}
                        </select>
                    </div>


                    {/* Vehículo */}
                    <div>
                        <label className="text-sm font-medium">Vehículo</label>
                        <select
                            className="w-full mt-1 border rounded-lg px-3 py-2"
                            onChange={e => onCarChange(Number(e.target.value))}
                        >
                            <option>Seleccione vehículo</option>
                            {filteredCars.map(c => (
                                <option key={c.id} value={c.id}>
                                    {c.model} ({c.year})
                                </option>
                            ))}
                        </select>
                    </div>


                    {/* Precio */}
                    <div>
                        <label className="text-sm font-medium">Total</label>
                        <input
                            type="number"
                            value={price}
                            className="w-full mt-1 border rounded-lg px-3 py-2 bg-slate-50"
                            readOnly
                        />
                    </div>
                </div>

                {/* Footer */}
                <div className="flex justify-end gap-3 px-6 py-4 border-t bg-slate-50">
                    <button onClick={onClose} className="px-4 py-2 border rounded-lg">
                        Cancelar
                    </button>
                    <button
                        disabled={saving}
                        onClick={saveSale}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg"
                    >
                        Registrar venta directa
                    </button>
                </div>
            </div>
        </div>
    );
}


