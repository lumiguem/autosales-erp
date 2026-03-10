import React, { useMemo, useState, useEffect } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Filter, Plus, Search, UserRoundSearch, X } from "lucide-react";
import type { Lead, LeadCreate, LeadStatus } from "../types";
import { leadService } from "../services/leadService";

interface LeadsViewProps {
    onOpenLeadDetail: (leadId: number) => void;
}

const STATUS_LABEL: Record<LeadStatus, string> = {
    NEW: "Nuevo",
    CONTACTED: "Contactado",
    QUALIFIED: "Calificado",
    CONVERTED: "Convertido",
    LOST: "Perdido"
};

const STATUS_BADGE: Record<LeadStatus, string> = {
    NEW: "bg-slate-100 text-slate-700",
    CONTACTED: "bg-blue-50 text-blue-700",
    QUALIFIED: "bg-amber-50 text-amber-700",
    CONVERTED: "bg-emerald-50 text-emerald-700",
    LOST: "bg-rose-50 text-rose-700"
};

const emptyLeadForm: LeadCreate = {
    name: "",
    lastname: "",
    dni: "",
    phone: "",
    email: "",
    address: "",
    company: "Particular",
    source: "Web",
    status: "NEW"
};

export function LeadsView({ onOpenLeadDetail }: LeadsViewProps) {
    const [leads, setLeads] = useState<Lead[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [page, setPage] = useState(0);
    const [size] = useState(10);
    const [totalPages, setTotalPages] = useState(0);
    const [totalElements, setTotalElements] = useState(0);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState<LeadStatus | "">("");
    const [sourceFilter, setSourceFilter] = useState("");

    const [showCreateModal, setShowCreateModal] = useState(false);
    const [newLead, setNewLead] = useState<LeadCreate>(emptyLeadForm);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const loadLeads = async () => {
            setLoading(true);
            setError(null);
            try {
                const data = await leadService.getPaged(page, size, {
                    search,
                    status: statusFilter,
                    source: sourceFilter
                });
                setLeads(data.content ?? []);
                setTotalPages(data.totalPages ?? 0);
                setTotalElements(data.totalElements ?? 0);
            } catch (err) {
                console.error("Error cargando leads", err);
                setError("No se pudieron cargar los leads.");
            } finally {
                setLoading(false);
            }
        };

        void loadLeads();
    }, [page, size, search, statusFilter, sourceFilter]);

    useEffect(() => {
        setPage(0);
    }, [search, statusFilter, sourceFilter]);

    const sourceOptions = useMemo(() => {
        return [...new Set(leads.map((lead) => lead.source).filter(Boolean))].sort();
    }, [leads]);

    const filteredLeads = leads;

    const handleCreateLead = async (event: React.FormEvent) => {
        event.preventDefault();
        setSaving(true);
        try {
            const created = await leadService.create(newLead);
            if (page === 0) {
                setLeads((prev) => [created, ...prev].slice(0, size));
            } else {
                setPage(0);
            }
            setTotalElements((prev) => prev + 1);
            setShowCreateModal(false);
            setNewLead(emptyLeadForm);
        } catch (err) {
            console.error("Error creando lead", err);
            setError("No se pudo crear el lead.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Leads</h2>
                    <p className="text-slate-500 text-sm">
                        Administra oportunidades comerciales y su estado.
                    </p>
                </div>
                <button
                    onClick={() => setShowCreateModal(true)}
                    className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-sm transition font-medium"
                >
                    <Plus size={16} />
                    Nuevo Lead
                </button>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="flex items-center bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
                        <Search size={16} className="text-slate-400 mr-2" />
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Buscar por nombre, email, telefono, DNI, empresa"
                            className="w-full bg-transparent text-sm outline-none text-slate-700"
                        />
                    </div>

                    <div className="flex items-center bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
                        <Filter size={16} className="text-slate-400 mr-2" />
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value as LeadStatus | "")}
                            className="w-full bg-transparent text-sm outline-none text-slate-700"
                        >
                            <option value="">Todos los estados</option>
                            {Object.entries(STATUS_LABEL).map(([value, label]) => (
                                <option key={value} value={value}>
                                    {label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex items-center bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
                        <UserRoundSearch size={16} className="text-slate-400 mr-2" />
                        <select
                            value={sourceFilter}
                            onChange={(e) => setSourceFilter(e.target.value)}
                            className="w-full bg-transparent text-sm outline-none text-slate-700"
                        >
                            <option value="">Todas las fuentes</option>
                            {sourceOptions.map((source) => (
                                <option key={source} value={source}>
                                    {source}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                {loading ? (
                    <div className="p-6 text-slate-500">Cargando leads...</div>
                ) : error ? (
                    <div className="p-6 text-rose-600">{error}</div>
                ) : filteredLeads.length === 0 ? (
                    <div className="p-10 text-center text-slate-500">No se encontraron leads con los filtros actuales.</div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full text-sm">
                            <thead className="bg-slate-50 text-slate-600 uppercase text-xs sticky top-0">
                                <tr>
                                    <th className="px-6 py-3 text-left">Lead</th>
                                    <th className="px-6 py-3 text-left">Telefono</th>
                                    <th className="px-6 py-3 text-left">Correo</th>
                                    <th className="px-6 py-3 text-left">Empresa</th>
                                    <th className="px-6 py-3 text-left">Fuente</th>
                                    <th className="px-6 py-3 text-left">Estado</th>
                                    <th className="px-6 py-3 text-right">Acciones</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {filteredLeads.map((lead, index) => (
                                    <tr
                                        key={lead.id}
                                        className={`hover:bg-slate-50 ${index % 2 === 0 ? "bg-white" : "bg-slate-50/30"}`}
                                    >
                                        <td className="px-6 py-4">
                                            <p className="font-semibold text-slate-800">{lead.name} {lead.lastname}</p>
                                            <p className="text-xs text-slate-500">DNI: {lead.dni || "N/A"}</p>
                                        </td>
                                        <td className="px-6 py-4 text-slate-700">{lead.phone || "N/A"}</td>
                                        <td className="px-6 py-4 text-slate-700">{lead.email || "N/A"}</td>
                                        <td className="px-6 py-4 text-slate-700">{lead.company || "Particular"}</td>
                                        <td className="px-6 py-4 text-slate-700">{lead.source || "N/A"}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${STATUS_BADGE[lead.status]}`}>
                                                {STATUS_LABEL[lead.status]}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button
                                                type="button"
                                                onClick={() => onOpenLeadDetail(lead.id)}
                                                aria-label="Abrir detalle del lead"
                                                title="Abrir detalle"
                                                className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-700 shadow-sm transition-all hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                                            >
                                                <ArrowUpRight size={14} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            <div className="flex items-center justify-between px-2">
                <p className="text-sm text-slate-500">
                    Mostrando {filteredLeads.length} de {totalElements} leads
                </p>
                <div className="flex items-center gap-2">
                    <button
                        disabled={page === 0}
                        onClick={() => setPage((prev) => Math.max(0, prev - 1))}
                        className="flex items-center gap-1 px-3 py-1.5 text-sm border rounded-lg disabled:opacity-40 hover:bg-white transition"
                    >
                        <ChevronLeft size={16} />
                        Anterior
                    </button>
                    <span className="text-sm text-slate-600">
                        Pagina {page + 1} de {Math.max(totalPages, 1)}
                    </span>
                    <button
                        disabled={totalPages === 0 || page + 1 >= totalPages}
                        onClick={() => setPage((prev) => prev + 1)}
                        className="flex items-center gap-1 px-3 py-1.5 text-sm border rounded-lg disabled:opacity-40 hover:bg-white transition"
                    >
                        Siguiente
                        <ChevronRight size={16} />
                    </button>
                </div>
            </div>

            {showCreateModal && (
                <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-[2px] flex items-center justify-center p-4">
                    <div className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200 shadow-xl">
                        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                            <h3 className="text-lg font-bold text-slate-800">Crear Nuevo Lead</h3>
                            <button
                                onClick={() => setShowCreateModal(false)}
                                className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100"
                                aria-label="Cerrar"
                            >
                                <X size={16} />
                            </button>
                        </div>

                        <form onSubmit={handleCreateLead} className="p-6 space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <input
                                    required
                                    value={newLead.name}
                                    onChange={(e) => setNewLead((prev) => ({ ...prev, name: e.target.value }))}
                                    placeholder="Nombre"
                                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                                <input
                                    required
                                    value={newLead.lastname}
                                    onChange={(e) => setNewLead((prev) => ({ ...prev, lastname: e.target.value }))}
                                    placeholder="Apellido"
                                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                                <input
                                    value={newLead.dni}
                                    onChange={(e) => setNewLead((prev) => ({ ...prev, dni: e.target.value }))}
                                    placeholder="DNI"
                                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                                <input
                                    required
                                    value={newLead.phone}
                                    onChange={(e) => setNewLead((prev) => ({ ...prev, phone: e.target.value }))}
                                    placeholder="Telefono"
                                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                                <input
                                    required
                                    type="email"
                                    value={newLead.email}
                                    onChange={(e) => setNewLead((prev) => ({ ...prev, email: e.target.value }))}
                                    placeholder="Correo"
                                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                                <input
                                    value={newLead.company}
                                    onChange={(e) => setNewLead((prev) => ({ ...prev, company: e.target.value }))}
                                    placeholder="Empresa"
                                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                                <input
                                    value={newLead.source}
                                    onChange={(e) => setNewLead((prev) => ({ ...prev, source: e.target.value }))}
                                    placeholder="Fuente (Web, Referido, Feria...)"
                                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                                <select
                                    value={newLead.status}
                                    onChange={(e) => setNewLead((prev) => ({ ...prev, status: e.target.value as LeadStatus }))}
                                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                >
                                    {Object.entries(STATUS_LABEL).map(([value, label]) => (
                                        <option key={value} value={value}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <textarea
                                value={newLead.address}
                                onChange={(e) => setNewLead((prev) => ({ ...prev, address: e.target.value }))}
                                placeholder="Direccion"
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm h-20 resize-none"
                            />

                            <div className="flex justify-end gap-2 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setShowCreateModal(false)}
                                    className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 text-sm"
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium disabled:opacity-60"
                                >
                                    {saving ? "Guardando..." : "Guardar Lead"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
