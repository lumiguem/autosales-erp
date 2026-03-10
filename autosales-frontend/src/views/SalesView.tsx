import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, FileText, Plus } from "lucide-react";
import { saleService } from "../services/saleService";
import { quoteService } from "../services/quoteService";
import { leadService } from "../services/leadService";
import { carService } from "../services/carService";
import { authService } from "../services/authService";
import type { Car, Lead, Quote, QuoteStatus, Sale, SaleDetail } from "../types";
import { NewSaleModal } from "../modals/NewSaleModal.tsx";
import { NewQuoteModal } from "../modals/NewQuoteModal.tsx";

type SalesTab = "summary" | "quotes" | "closed";

interface SalesViewProps {
    sales: Sale[];
    cars: Car[];
    initialQuoteLeadId?: number | null;
    onQuoteLeadConsumed?: () => void;
}

const QUOTE_STATUS_LABEL: Record<QuoteStatus, string> = {
    DRAFT: "Borrador",
    SENT: "Enviada",
    ACCEPTED: "Aceptada",
    REJECTED: "Rechazada",
    EXPIRED: "Expirada",
    CANCELLED: "Cancelada"
};

const QUOTE_STATUS_BADGE: Record<QuoteStatus, string> = {
    DRAFT: "bg-slate-100 text-slate-700",
    SENT: "bg-blue-50 text-blue-700",
    ACCEPTED: "bg-emerald-50 text-emerald-700",
    REJECTED: "bg-rose-50 text-rose-700",
    EXPIRED: "bg-amber-50 text-amber-700",
    CANCELLED: "bg-slate-200 text-slate-700"
};

const nowAsLocalDateTime = () => new Date().toISOString().slice(0, 19);

export function SalesView({ sales, cars, initialQuoteLeadId = null, onQuoteLeadConsumed }: SalesViewProps) {
    const currentUserId = authService.getCurrentUserId();
    const [tab, setTab] = useState<SalesTab>(initialQuoteLeadId ? "quotes" : "closed");
    const [showNewSale, setShowNewSale] = useState(false);
    const [showNewQuote, setShowNewQuote] = useState(false);
    const [newQuoteInitialLeadId, setNewQuoteInitialLeadId] = useState<number | null>(initialQuoteLeadId);

    const [salesRows, setSalesRows] = useState<SaleDetail[]>([]);
    const [salesLoading, setSalesLoading] = useState(false);
    const [salesPage, setSalesPage] = useState(0);

    const [quotes, setQuotes] = useState<Quote[]>([]);
    const [quotesLoading, setQuotesLoading] = useState(false);
    const [quotesPage, setQuotesPage] = useState(0);
    const [quotesTotalPages, setQuotesTotalPages] = useState(1);
    const [quoteStatusFilter, setQuoteStatusFilter] = useState<QuoteStatus | "">("");
    const [quoteLeadFilter, setQuoteLeadFilter] = useState<number | null>(null);
    const [leads, setLeads] = useState<Lead[]>([]);
    const [quoteCars, setQuoteCars] = useState<Car[]>([]);
    const [acceptingQuoteId, setAcceptingQuoteId] = useState<number | null>(null);

    const acceptedQuotes = useMemo(
        () => quotes.filter((quote) => quote.status === "ACCEPTED").length,
        [quotes]
    );

    useEffect(() => {
        if (!initialQuoteLeadId) return;
        setTab("quotes");
        setNewQuoteInitialLeadId(initialQuoteLeadId);
        setShowNewQuote(true);
        onQuoteLeadConsumed?.();
    }, [initialQuoteLeadId, onQuoteLeadConsumed]);

    useEffect(() => {
        if (tab !== "closed") return;
        void loadSales();
    }, [salesPage, tab]);

    useEffect(() => {
        if (tab !== "quotes") return;
        void loadQuotes();
    }, [quotesPage, quoteStatusFilter, quoteLeadFilter, tab]);

    useEffect(() => {
        if (tab !== "quotes") return;
        if (leads.length > 0) return;
        void loadLeads();
    }, [tab, leads.length]);

    useEffect(() => {
        if (tab !== "quotes") return;
        void loadQuoteCars();
    }, [tab]);

    const loadSales = async () => {
        setSalesLoading(true);
        try {
            const res = await saleService.getPaged(salesPage, 10);
            setSalesRows(res.content);
        } catch (error) {
            console.error("Error cargando ventas", error);
        } finally {
            setSalesLoading(false);
        }
    };

    const loadQuotes = async () => {
        setQuotesLoading(true);
        try {
            const res = await quoteService.getPaged(quotesPage, 10, {
                status: quoteStatusFilter || undefined,
                leadId: quoteLeadFilter ?? undefined
            });
            setQuotes(res.content ?? []);
            setQuotesTotalPages(Math.max(res.totalPages ?? 1, 1));
        } catch (error) {
            console.error("Error cargando cotizaciones", error);
            setQuotes([]);
        } finally {
            setQuotesLoading(false);
        }
    };

    const loadLeads = async () => {
        try {
            const res = await leadService.getPaged(0, 500);
            setLeads(res.content ?? []);
        } catch (error) {
            console.error("Error cargando leads para cotizaciones", error);
            setLeads([]);
        }
    };

    const loadQuoteCars = async () => {
        try {
            const res = await carService.getAll();
            setQuoteCars(res ?? []);
        } catch (error) {
            console.error("Error cargando vehiculos para cotizaciones", error);
            setQuoteCars([]);
        }
    };

    const leadsById = useMemo(
        () => new Map(leads.map((lead) => [lead.id, lead])),
        [leads]
    );

    const carsById = useMemo(
        () => new Map([...cars, ...quoteCars].map((car) => [car.id, car])),
        [cars, quoteCars]
    );

    const getLeadDisplay = (quote: Quote) => {
        const directName = [quote.leadName, quote.leadLastname].filter(Boolean).join(" ").trim();
        if (directName) return directName;

        const lead = leadsById.get(quote.leadId);
        if (!lead) return `Lead #${quote.leadId}`;
        return `${lead.name} ${lead.lastname}`.trim();
    };

    const getVehicleDisplay = (quote: Quote) => {
        const car = carsById.get(quote.carId);
        const brand = car?.brandName ?? quote.carBrandName;
        const model = car?.model ?? quote.carModel;
        const year = car?.year ?? quote.carYear;
        const vehicleText = [brand, model, year].filter((part) => part !== undefined && part !== null && part !== "").join(" ");

        return vehicleText || `Vehiculo #${quote.carId}`;
    };

    const handleQuoteStatus = async (quoteId: number, status: QuoteStatus) => {
        try {
            await quoteService.updateStatus(quoteId, status);
            await loadQuotes();
        } catch (error) {
            console.error("Error actualizando estado de cotizacion", error);
            alert("No se pudo actualizar el estado de la cotizacion.");
        }
    };

    const confirmAcceptQuote = async (quote: Quote) => {
        if (!currentUserId) {
            alert("No se pudo identificar el usuario autenticado.");
            return;
        }
        if (acceptingQuoteId === quote.id) return;
        setAcceptingQuoteId(quote.id);
        try {
            await quoteService.accept(quote.id, {
                usuarioId: currentUserId,
                saleDate: nowAsLocalDateTime()
            });
            await Promise.all([loadQuotes(), loadSales()]);
        } catch (error) {
            console.error("Error aceptando cotizacion", error);
            alert("No se pudo aceptar la cotizacion.");
        } finally {
            setAcceptingQuoteId((current) => (current === quote.id ? null : current));
        }
    };

    const handleAcceptQuote = async (quote: Quote) => {
        await confirmAcceptQuote(quote);
    };

    const handleQuoteSaved = async () => {
        await Promise.all([loadQuotes(), loadQuoteCars()]);
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between flex-wrap gap-3">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Ventas</h2>
                    <p className="text-slate-500 text-sm">Gestione cotizaciones y cierre comercial.</p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => {
                            setTab("quotes");
                            setNewQuoteInitialLeadId(null);
                            setShowNewQuote(true);
                        }}
                        className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg shadow hover:bg-indigo-700 transition"
                    >
                        <FileText size={16} />
                        Nueva Cotizacion
                    </button>
                    <button
                        onClick={() => {
                            setTab("closed");
                            setShowNewSale(true);
                        }}
                        className="flex items-center gap-2 border border-slate-300 bg-white text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-50 transition"
                    >
                        <Plus size={16} />
                        Venta directa
                    </button>
                </div>
            </div>

            <div className="rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-sm text-indigo-900">
                Flujo recomendado: <span className="font-semibold">Nueva cotizacion</span>{" -> "}<span className="font-semibold">Enviar</span>{" -> "}<span className="font-semibold">Aceptar</span> para registrar la venta automaticamente.
                Usa <span className="font-semibold">Venta directa</span> solo cuando no haya cotizacion previa.
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-2 inline-flex">
                <button
                    onClick={() => setTab("summary")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition ${tab === "summary" ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100"}`}
                >
                    Resumen
                </button>
                <button
                    onClick={() => setTab("quotes")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition ${tab === "quotes" ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100"}`}
                >
                    Cotizaciones
                </button>
                <button
                    onClick={() => setTab("closed")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition ${tab === "closed" ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100"}`}
                >
                    Ventas Cerradas
                </button>
            </div>

            {tab === "summary" && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <article className="rounded-xl border border-slate-200 bg-white p-5">
                        <p className="text-sm text-slate-500">Ventas registradas (cache)</p>
                        <p className="text-2xl font-bold text-slate-800">{sales.length}</p>
                    </article>
                    <article className="rounded-xl border border-slate-200 bg-white p-5">
                        <p className="text-sm text-slate-500">Autos cargados</p>
                        <p className="text-2xl font-bold text-slate-800">{cars.length}</p>
                    </article>
                    <article className="rounded-xl border border-slate-200 bg-white p-5">
                        <p className="text-sm text-slate-500">Cotizaciones aceptadas (pagina actual)</p>
                        <p className="text-2xl font-bold text-emerald-700">{acceptedQuotes}</p>
                    </article>
                </div>
            )}

            {tab === "quotes" && (
                <div className="space-y-4">
                    <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap gap-3 items-center">
                        <select
                            value={quoteStatusFilter}
                            onChange={(e) => {
                                setQuoteStatusFilter(e.target.value as QuoteStatus | "");
                                setQuotesPage(0);
                            }}
                            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                        >
                            <option value="">Todos los estados</option>
                            {Object.entries(QUOTE_STATUS_LABEL).map(([value, label]) => (
                                <option key={value} value={value}>{label}</option>
                            ))}
                        </select>
                        <input
                            value={quoteLeadFilter ?? ""}
                            onChange={(e) => {
                                const parsed = Number(e.target.value);
                                setQuoteLeadFilter(Number.isNaN(parsed) || !e.target.value ? null : parsed);
                                setQuotesPage(0);
                            }}
                            placeholder="Filtrar por Lead ID"
                            className="rounded-lg border border-slate-300 px-3 py-2 text-sm w-48"
                        />
                    </div>

                    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                        {quotesLoading ? (
                            <div className="p-6 text-slate-500">Cargando cotizaciones...</div>
                        ) : quotes.length === 0 ? (
                            <div className="p-6 text-slate-500">No hay cotizaciones para los filtros seleccionados.</div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="min-w-full text-sm">
                                    <thead className="bg-slate-50 text-slate-600 uppercase text-xs">
                                        <tr>
                                            <th className="px-4 py-3 text-left">#</th>
                                            <th className="px-4 py-3 text-left">Lead</th>
                                            <th className="px-4 py-3 text-left">Vehiculo</th>
                                            <th className="px-4 py-3 text-right">Total</th>
                                            <th className="px-4 py-3 text-left">Vigencia</th>
                                            <th className="px-4 py-3 text-left">Estado</th>
                                            <th className="px-4 py-3 text-right">Acciones</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {quotes.map((quote) => (
                                            <tr key={quote.id} className="hover:bg-slate-50">
                                                <td className="px-4 py-3 font-medium text-slate-800">#{quote.id}</td>
                                                <td className="px-4 py-3 text-slate-700">{getLeadDisplay(quote)}</td>
                                                <td className="px-4 py-3 text-slate-700">{getVehicleDisplay(quote)}</td>
                                                <td className="px-4 py-3 text-right font-semibold text-emerald-700">
                                                    ${quote.totalAmount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                                                </td>
                                                <td className="px-4 py-3 text-slate-600">
                                                    {quote.validUntil ? new Date(quote.validUntil).toLocaleDateString("es-PE") : "Sin vigencia"}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${QUOTE_STATUS_BADGE[quote.status]}`}>
                                                        {QUOTE_STATUS_LABEL[quote.status]}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="flex justify-end gap-2">
                                                        {quote.status === "DRAFT" && (
                                                            <button
                                                                onClick={() => void handleQuoteStatus(quote.id, "SENT")}
                                                                className="text-xs px-2 py-1 rounded border border-blue-200 text-blue-700 hover:bg-blue-50"
                                                            >
                                                                Enviar
                                                            </button>
                                                        )}
                                                        {quote.status === "SENT" && (
                                                            <button
                                                                onClick={() => void handleAcceptQuote(quote)}
                                                                disabled={acceptingQuoteId === quote.id}
                                                                className="text-xs px-2 py-1 rounded border border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                                                            >
                                                                {acceptingQuoteId === quote.id ? "Aceptando..." : "Aceptar"}
                                                            </button>
                                                        )}
                                                        {(quote.status === "DRAFT" || quote.status === "SENT") && (
                                                            <button
                                                                onClick={() => void handleQuoteStatus(quote.id, "CANCELLED")}
                                                                className="text-xs px-2 py-1 rounded border border-rose-200 text-rose-700 hover:bg-rose-50"
                                                            >
                                                                Cancelar
                                                            </button>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200 bg-slate-50">
                            <span className="text-sm text-slate-500">
                                Pagina {quotesPage + 1} de {quotesTotalPages}
                            </span>
                            <div className="flex gap-2">
                                <button
                                    disabled={quotesPage === 0}
                                    onClick={() => setQuotesPage((prev) => Math.max(0, prev - 1))}
                                    className="flex items-center gap-1 px-3 py-1.5 text-sm border rounded-lg disabled:opacity-40 hover:bg-white transition"
                                >
                                    <ChevronLeft size={16} />
                                    Anterior
                                </button>
                                <button
                                    disabled={quotesPage + 1 >= quotesTotalPages}
                                    onClick={() => setQuotesPage((prev) => prev + 1)}
                                    className="flex items-center gap-1 px-3 py-1.5 text-sm border rounded-lg disabled:opacity-40 hover:bg-white transition"
                                >
                                    Siguiente
                                    <ChevronRight size={16} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {tab === "closed" && (
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    {salesLoading ? (
                        <div className="p-6 text-slate-500">Cargando ventas...</div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="min-w-full text-sm">
                                <thead className="bg-slate-50 text-slate-600 uppercase text-xs sticky top-0">
                                    <tr>
                                        <th className="px-6 py-3 text-left">Vehiculo</th>
                                        <th className="px-6 py-3 text-left">Marca</th>
                                        <th className="px-6 py-3 text-left">Ano</th>
                                        <th className="px-6 py-3 text-left">Cliente</th>
                                        <th className="px-6 py-3 text-left">Vendedor</th>
                                        <th className="px-6 py-3 text-right">Total</th>
                                        <th className="px-6 py-3 text-left">Fecha</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {salesRows.map((sale, index) => (
                                        <tr key={sale.saleId} className={`hover:bg-slate-50 ${index % 2 === 0 ? "bg-white" : "bg-slate-50/40"}`}>
                                            <td className="px-6 py-4 font-medium text-slate-800">{sale.carModel}</td>
                                            <td className="px-6 py-4">
                                                <span className="px-2 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-medium">{sale.brandName}</span>
                                            </td>
                                            <td className="px-6 py-4 text-slate-700">{sale.year}</td>
                                            <td className="px-6 py-4 text-slate-700">{sale.customerName}</td>
                                            <td className="px-6 py-4">
                                                <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-600 text-xs">{sale.userName}</span>
                                            </td>
                                            <td className="px-6 py-4 text-right font-semibold text-green-600">
                                                ${sale.totalPrice.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                                            </td>
                                            <td className="px-6 py-4 text-slate-500">
                                                {new Date(sale.saleDate).toLocaleDateString("es-PE", { day: "2-digit", month: "short", year: "numeric" })}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                    <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200 bg-slate-50">
                        <span className="text-sm text-slate-500">Pagina {salesPage + 1}</span>
                        <div className="flex gap-2">
                            <button
                                disabled={salesPage === 0}
                                onClick={() => setSalesPage((prev) => Math.max(0, prev - 1))}
                                className="flex items-center gap-1 px-3 py-1.5 text-sm border rounded-lg disabled:opacity-40 hover:bg-white transition"
                            >
                                <ChevronLeft size={16} />
                                Anterior
                            </button>
                            <button
                                onClick={() => setSalesPage((prev) => prev + 1)}
                                className="flex items-center gap-1 px-3 py-1.5 text-sm border rounded-lg hover:bg-white transition"
                            >
                                Siguiente
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {showNewSale && (
                <NewSaleModal
                    onClose={() => setShowNewSale(false)}
                    onSaved={loadSales}
                />
            )}

            {showNewQuote && (
                <NewQuoteModal
                    initialLeadId={newQuoteInitialLeadId}
                    onClose={() => setShowNewQuote(false)}
                    onSaved={handleQuoteSaved}
                />
            )}

        </div>
    );
}
