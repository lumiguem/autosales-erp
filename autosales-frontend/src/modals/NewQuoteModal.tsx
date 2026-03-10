import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import { leadService } from "../services/leadService";
import { carService } from "../services/carService";
import { quoteService } from "../services/quoteService";
import { CarStatus, type Car, type Lead, type LeadStatus } from "../types";

interface Props {
    onClose: () => void;
    onSaved: () => void;
    initialLeadId?: number | null;
}

const ALLOWED_LEAD_STATUS: LeadStatus[] = ["CONTACTED", "QUALIFIED"];
const toLocalDateTime = (dateValue: string, endOfDay = false) => {
    if (!dateValue) return null;
    return `${dateValue}T${endOfDay ? "23:59:59" : "00:00:00"}`;
};

export function NewQuoteModal({ onClose, onSaved, initialLeadId = null }: Props) {
    const [leads, setLeads] = useState<Lead[]>([]);
    const [cars, setCars] = useState<Car[]>([]);
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [leadId, setLeadId] = useState<number | null>(initialLeadId);
    const [carId, setCarId] = useState<number | null>(null);
    const [validUntil, setValidUntil] = useState<string>("");
    const [subtotal, setSubtotal] = useState<number>(0);
    const [discountAmount, setDiscountAmount] = useState<number>(0);
    const [taxAmount, setTaxAmount] = useState<number>(0);
    const [feesAmount, setFeesAmount] = useState<number>(0);
    const [notes, setNotes] = useState<string>("");

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            setError(null);
            try {
                const [leadsRes, carsRes] = await Promise.all([
                    leadService.getPaged(0, 200, {}),
                    carService.getAll()
                ]);

                setLeads((leadsRes.content ?? []).filter((lead) => ALLOWED_LEAD_STATUS.includes(lead.status)));
                setCars((carsRes ?? []).filter((car) => car.status === CarStatus.DISPONIBLE));
            } catch (err) {
                console.error("Error cargando datos para cotizacion", err);
                setError("No se pudo cargar datos para crear la cotizacion.");
            } finally {
                setLoading(false);
            }
        };

        void loadData();
    }, []);

    const totalAmount = useMemo(() => {
        return Math.max(0, subtotal - discountAmount + taxAmount + feesAmount);
    }, [subtotal, discountAmount, taxAmount, feesAmount]);

    const selectedLead = useMemo(
        () => leads.find((lead) => lead.id === leadId) ?? null,
        [leads, leadId]
    );

    const onCarChange = (selectedCarId: number) => {
        setCarId(selectedCarId);
        const selectedCar = cars.find((car) => car.id === selectedCarId);
        setSubtotal(selectedCar?.price ?? 0);
    };

    const handleSave = async () => {
        if (!leadId || !carId) {
            setError("Selecciona lead y vehiculo para continuar.");
            return;
        }

        setSaving(true);
        setError(null);
        try {
            await quoteService.create({
                leadId,
                carId,
                validUntil: toLocalDateTime(validUntil, true),
                subtotal,
                discountAmount,
                taxAmount,
                feesAmount,
                totalAmount,
                notes: notes.trim() || undefined
            });
            onSaved();
            onClose();
        } catch (err) {
            console.error("Error creando cotizacion", err);
            setError("No se pudo crear la cotizacion. Verifica etapa del lead y datos.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-[2px] flex items-center justify-center p-4">
            <div className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200 shadow-xl">
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                    <h3 className="text-lg font-bold text-slate-800">Nueva Cotizacion</h3>
                    <button onClick={onClose} className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100" aria-label="Cerrar">
                        <X size={16} />
                    </button>
                </div>

                <div className="p-6 space-y-4">
                    {loading ? (
                        <p className="text-sm text-slate-500">Cargando datos...</p>
                    ) : (
                        <>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <div>
                                    <label className="text-sm font-medium text-slate-700">Lead</label>
                                    <select
                                        value={leadId ?? ""}
                                        onChange={(e) => setLeadId(e.target.value ? Number(e.target.value) : null)}
                                        className="w-full mt-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                    >
                                        <option value="">Seleccione lead</option>
                                        {leads.map((lead) => (
                                            <option key={lead.id} value={lead.id}>
                                                {lead.name} {lead.lastname} ({lead.status})
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-slate-700">Vigencia</label>
                                    <input
                                        type="date"
                                        value={validUntil}
                                        onChange={(e) => setValidUntil(e.target.value)}
                                        className="w-full mt-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                    />
                                </div>
                            </div>

                            {selectedLead && (
                                <div className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs text-blue-800">
                                    Lead seleccionado: {selectedLead.name} {selectedLead.lastname} - Estado {selectedLead.status}
                                </div>
                            )}

                            <div>
                                <label className="text-sm font-medium text-slate-700">Vehiculo</label>
                                <select
                                    value={carId ?? ""}
                                    onChange={(e) => onCarChange(Number(e.target.value))}
                                    className="w-full mt-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                >
                                    <option value="">Seleccione vehiculo</option>
                                    {cars.map((car) => (
                                        <option key={car.id} value={car.id}>
                                            {car.model} ({car.year}) - ${car.price.toLocaleString("en-US")}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                <div>
                                    <label className="text-xs font-medium text-slate-600">Subtotal</label>
                                    <input
                                        type="number"
                                        value={subtotal}
                                        onChange={(e) => setSubtotal(Number(e.target.value))}
                                        className="w-full mt-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-medium text-slate-600">Descuento</label>
                                    <input
                                        type="number"
                                        value={discountAmount}
                                        onChange={(e) => setDiscountAmount(Number(e.target.value))}
                                        className="w-full mt-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-medium text-slate-600">Impuestos</label>
                                    <input
                                        type="number"
                                        value={taxAmount}
                                        onChange={(e) => setTaxAmount(Number(e.target.value))}
                                        className="w-full mt-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-medium text-slate-600">Gastos</label>
                                    <input
                                        type="number"
                                        value={feesAmount}
                                        onChange={(e) => setFeesAmount(Number(e.target.value))}
                                        className="w-full mt-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="text-sm font-medium text-slate-700">Notas</label>
                                <textarea
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                    placeholder="Notas para esta version de cotizacion"
                                    className="w-full mt-1 rounded-lg border border-slate-300 px-3 py-2 text-sm h-24 resize-none"
                                />
                            </div>

                            <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
                                Total cotizado: ${totalAmount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                            </div>
                        </>
                    )}

                    {error && (
                        <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
                            {error}
                        </div>
                    )}
                </div>

                <div className="flex justify-end gap-2 px-6 py-4 border-t border-slate-100 bg-slate-50">
                    <button onClick={onClose} className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 text-sm">
                        Cancelar
                    </button>
                    <button
                        disabled={saving || loading}
                        onClick={handleSave}
                        className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium disabled:opacity-50"
                    >
                        {saving ? "Guardando..." : "Guardar cotizacion"}
                    </button>
                </div>
            </div>
        </div>
    );
}
