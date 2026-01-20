import { useEffect, useState } from "react";
import { saleService } from "../services/saleService";
import type { SaleDetail } from "../types";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Plus } from "lucide-react";
import {NewSaleModal} from "../modals/NewSaleModal.tsx";


export function SalesView() {
    const [sales, setSales] = useState<SaleDetail[]>([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(0);
    const [showNewSale, setShowNewSale] = useState(false);


    useEffect(() => {
        loadSales();
    }, [page]);

    const loadSales = async () => {
        setLoading(true);
        try {
            const res = await saleService.getPaged(page, 10);
            setSales(res.content);
        } catch (error) {
            console.error("Error cargando ventas", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-800">Ventas</h2>
                <p className="text-slate-500 text-sm">
                    Historial de transacciones realizadas
                </p>
            </div>
            <button
                onClick={() => setShowNewSale(true)}
                className="flex items-center gap-2 bg-blue-600 text-white
                   px-4 py-2 rounded-lg shadow
                   hover:bg-blue-700 transition"
            >
                <Plus size={18} />
                Nueva Venta
            </button>
            {/* Table */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                {loading ? (
                    <div className="p-6 text-slate-500">Cargando ventas...</div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full text-sm">
                            <thead className="bg-slate-50 text-slate-600 uppercase text-xs sticky top-0">
                            <tr>
                                <th className="px-6 py-3 text-left">Vehículo</th>
                                <th className="px-6 py-3 text-left">Marca</th>
                                <th className="px-6 py-3 text-left">Año</th>
                                <th className="px-6 py-3 text-left">Cliente</th>
                                <th className="px-6 py-3 text-left">Vendedor</th>
                                <th className="px-6 py-3 text-right">Total</th>
                                <th className="px-6 py-3 text-left">Fecha</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                            {sales.map((sale, index) => (
                                <tr
                                    key={sale.saleId}
                                    className={`hover:bg-slate-50 ${
                                        index % 2 === 0 ? "bg-white" : "bg-slate-50/40"
                                    }`}
                                >
                                    <td className="px-6 py-4 font-medium text-slate-800">
                                        {sale.carModel}
                                    </td>
                                    <td className="px-6 py-4">
                                            <span className="px-2 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-medium">
                                                {sale.brandName}
                                            </span>
                                    </td>
                                    <td className="px-6 py-4 text-slate-700">
                                               {sale.year}
                                    </td>
                                    <td className="px-6 py-4 text-slate-700">
                                        {sale.customerName}
                                    </td>
                                    <td className="px-6 py-4">
                                            <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-600 text-xs">
                                                {sale.userName}
                                            </span>
                                    </td>
                                    <td className="px-6 py-4 text-right font-semibold text-green-600">
                                        $
                                        {sale.totalPrice.toLocaleString("en-US", {
                                            minimumFractionDigits: 2
                                        })}
                                    </td>
                                    <td className="px-6 py-4 text-slate-500">
                                        {new Date(sale.saleDate).toLocaleDateString("es-PE", {
                                            day: "2-digit",
                                            month: "short",
                                            year: "numeric"
                                        })}
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                )}



                {/* Pagination */}
                <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200 bg-slate-50">
                    <span className="text-sm text-slate-500">
                        Página {page + 1}
                    </span>

                    <div className="flex gap-2">
                        <button
                            disabled={page === 0}
                            onClick={() => setPage(p => p - 1)}
                            className="flex items-center gap-1 px-3 py-1.5 text-sm border rounded-lg
                                       disabled:opacity-40 hover:bg-white transition"
                        >
                            <ChevronLeft size={16} />
                            Anterior
                        </button>
                        <button
                            onClick={() => setPage(p => p + 1)}
                            className="flex items-center gap-1 px-3 py-1.5 text-sm border rounded-lg
                                       hover:bg-white transition"
                        >
                            Siguiente
                            <ChevronRight size={16} />
                        </button>
                    </div>
                </div>
            </div>

            {showNewSale && (
                <NewSaleModal
                    onClose={() => setShowNewSale(false)}
                    onSaved={loadSales}
                />
            )}

        </div>


    );
}
