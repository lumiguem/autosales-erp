import React, { useEffect, useMemo, useState } from "react";
import { Car as CarIcon, MapPin, Filter, CheckCircle2, Tag, RotateCcw, Plus, Pencil, DollarSign, ArrowRightLeft, Hash, ArrowUpDown, X, ClipboardCheck } from "lucide-react";
import { CarStatus, type Car } from "../types";
import { StatusBadge } from "../components/StatusBadge";
import { carService, type Page } from "../services/carService";
import { brandService } from "../services/brandService";
import { locationService } from "../services/locationService";
import { CarFormModal } from "../modals/CarFormModal.tsx";
import { TransferModal } from "../modals/TransferModal";

interface InventoryViewProps {
    onOpenCreateModal: () => void;
    onOpenEditModal: (car: Car) => void;
    onStatusChange: (carId: number, status: CarStatus) => void;
    onOpenTransferModal: (car: Car) => void;
}

type SortOption = "recent" | "priceAsc" | "priceDesc" | "yearDesc";

export const InventoryView: React.FC<InventoryViewProps> = () => {
    const [filters, setFilters] = useState({
        locationId: null as number | null,
        status: "" as CarStatus | "",
        brandId: null as number | null
    });

    const [page, setPage] = useState(0);
    const [size] = useState(12);
    const [totalPages, setTotalPages] = useState(0);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [selectedCar, setSelectedCar] = useState<Car | null>(null);
    const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);
    const [transferCar, setTransferCar] = useState<Car | null>(null);
    const [checklistCar, setChecklistCar] = useState<Car | null>(null);
    const [checklistDraft, setChecklistDraft] = useState({
        prepCleaned: false,
        prepPhotosReady: false,
        prepInspected: false,
        prepAccessoriesChecked: false
    });
    const [isSavingChecklist, setIsSavingChecklist] = useState(false);
    const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
    const [isMobileSortOpen, setIsMobileSortOpen] = useState(false);
    const [sortBy, setSortBy] = useState<SortOption>("recent");

    const [cars, setCars] = useState<Car[]>([]);
    const [brands, setBrands] = useState<{ id: number; name: string }[]>([]);
    const [locations, setLocations] = useState<{ id: number; sede: string }[]>([]);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const getBrandName = (brandId?: number | null) => brands.find((b) => b.id === brandId)?.name ?? "Sin marca";
    const getLocationName = (locationId?: number | null) => locations.find((l) => l.id === locationId)?.sede ?? "Sin sede";
    const getDocumentBadgeClass = (expiryDate?: string) => {
        if (!expiryDate) return "bg-slate-100 text-slate-600";
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const expiry = new Date(expiryDate);
        expiry.setHours(0, 0, 0, 0);
        const days = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
        if (days < 0) return "bg-rose-100 text-rose-700";
        if (days <= 30) return "bg-amber-100 text-amber-700";
        return "bg-emerald-100 text-emerald-700";
    };
    const getChecklistProgress = (car: Car) => {
        const checks = [
            Boolean(car.prepCleaned),
            Boolean(car.prepPhotosReady),
            Boolean(car.prepInspected),
            Boolean(car.prepAccessoriesChecked)
        ];
        return checks.filter(Boolean).length;
    };

    useEffect(() => {
        const loadLookups = async () => {
            try {
                const [b, l] = await Promise.all([brandService.getAll(), locationService.getAll()]);
                setBrands(b);
                setLocations(l);
            } catch (err) {
                console.error("Error cargando marcas/sedes", err);
            }
        };

        void loadLookups();
    }, []);

    const loadCars = async (currentPage: number) => {
        setLoading(true);
        setError(null);

        try {
            const data: Page<Car> = await carService.getPaged(currentPage, size);
            let pageContent = data.content ?? [];

            if (filters.locationId) {
                pageContent = pageContent.filter((c) => c.locationId === filters.locationId);
            }
            if (filters.brandId) {
                pageContent = pageContent.filter((c) => c.brandId === filters.brandId);
            }
            if (filters.status) {
                pageContent = pageContent.filter((c) => c.status === filters.status);
            }

            setCars(pageContent);
            setTotalPages(data.totalPages ?? 1);
        } catch (err) {
            console.error(err);
            setError("Error al cargar vehiculos desde el servidor.");
            setCars([]);
            setTotalPages(0);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        void loadCars(page);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [page]);

    useEffect(() => {
        setPage(0);
        void loadCars(0);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [filters.locationId, filters.brandId, filters.status]);

    const clearFilters = () => {
        setFilters({ locationId: null, status: "", brandId: null });
    };

    const hasActiveFilters = Boolean(filters.locationId || filters.brandId || filters.status);

    const sortedCars = useMemo(() => {
        const list = [...cars];

        switch (sortBy) {
            case "priceAsc":
                list.sort((a, b) => a.price - b.price);
                break;
            case "priceDesc":
                list.sort((a, b) => b.price - a.price);
                break;
            case "yearDesc":
                list.sort((a, b) => b.year - a.year);
                break;
            default:
                break;
        }

        return list;
    }, [cars, sortBy]);

    const activeFiltersSummary = useMemo(() => {
        const parts: string[] = [];
        if (filters.locationId) parts.push(`Sede: ${getLocationName(filters.locationId)}`);
        if (filters.brandId) parts.push(`Marca: ${getBrandName(filters.brandId)}`);
        if (filters.status) parts.push(`Estado: ${filters.status}`);
        return parts.length ? parts.join(" | ") : "Sin filtros";
    }, [filters.locationId, filters.brandId, filters.status]);

    const handlePrev = () => {
        if (page > 0) setPage((p) => p - 1);
    };

    const handleNext = () => {
        if (page + 1 < totalPages) setPage((p) => p + 1);
    };

    const handleCreateCar = async (formData: Partial<Car>, mode: "create" | "edit") => {
        if (mode !== "create") return;

        try {
            await carService.create({
                ...formData,
                status: formData.status ?? CarStatus.DISPONIBLE
            });
            setIsCreateModalOpen(false);
            void loadCars(page);
        } catch (createError) {
            console.error("Error al crear vehiculo:", createError);
            alert("Error al guardar el vehiculo");
        }
    };

    const handleOpenEditModal = (car: Car) => {
        setSelectedCar(car);
        setIsEditModalOpen(true);
    };

    const handleEditCar = async (formData: Partial<Car>, mode: "create" | "edit") => {
        if (mode !== "edit" || !selectedCar) return;

        try {
            await carService.update(selectedCar.id, {
                ...formData,
                status: formData.status ?? selectedCar.status
            });

            setIsEditModalOpen(false);
            setSelectedCar(null);
            void loadCars(page);
        } catch (updateError) {
            console.error("Error al editar vehiculo:", updateError);
            alert("Error al actualizar el vehiculo");
        }
    };

    const handleOpenTransferModal = (car: Car) => {
        setTransferCar(car);
        setIsTransferModalOpen(true);
    };

    const handleOpenChecklistModal = (car: Car) => {
        setChecklistCar(car);
        setChecklistDraft({
            prepCleaned: Boolean(car.prepCleaned),
            prepPhotosReady: Boolean(car.prepPhotosReady),
            prepInspected: Boolean(car.prepInspected),
            prepAccessoriesChecked: Boolean(car.prepAccessoriesChecked)
        });
    };

    const handleSaveChecklist = async () => {
        if (!checklistCar) return;
        setIsSavingChecklist(true);
        try {
            const prepReadyForSale =
                checklistDraft.prepCleaned
                && checklistDraft.prepPhotosReady
                && checklistDraft.prepInspected
                && checklistDraft.prepAccessoriesChecked;

            await carService.update(checklistCar.id, {
                model: checklistCar.model,
                year: checklistCar.year,
                vin: checklistCar.vin,
                price: checklistCar.price,
                color: checklistCar.color,
                mileage: checklistCar.mileage,
                brandId: checklistCar.brandId,
                image: checklistCar.image,
                status: checklistCar.status,
                locationId: checklistCar.locationId,
                soatNumber: checklistCar.soatNumber,
                soatExpiryDate: checklistCar.soatExpiryDate,
                technicalReviewNumber: checklistCar.technicalReviewNumber,
                technicalReviewExpiryDate: checklistCar.technicalReviewExpiryDate,
                prepCleaned: checklistDraft.prepCleaned,
                prepPhotosReady: checklistDraft.prepPhotosReady,
                prepInspected: checklistDraft.prepInspected,
                prepAccessoriesChecked: checklistDraft.prepAccessoriesChecked,
                prepReadyForSale
            });

            setChecklistCar(null);
            void loadCars(page);
        } catch (saveChecklistError) {
            console.error("Error actualizando checklist", saveChecklistError);
            alert("No se pudo actualizar el checklist.");
        } finally {
            setIsSavingChecklist(false);
        }
    };

    const handleTransferCar = async (carId: number, targetLocationId: number) => {
        const car = cars.find((c) => c.id === carId);
        if (!car) return;

        try {
            await carService.update(carId, {
                model: car.model,
                year: car.year,
                vin: car.vin,
                price: car.price,
                color: car.color,
                mileage: car.mileage,
                brandId: car.brandId,
                image: car.image,
                status: car.status,
                locationId: targetLocationId,
                soatNumber: car.soatNumber,
                soatExpiryDate: car.soatExpiryDate,
                technicalReviewNumber: car.technicalReviewNumber,
                technicalReviewExpiryDate: car.technicalReviewExpiryDate,
                prepCleaned: car.prepCleaned,
                prepPhotosReady: car.prepPhotosReady,
                prepInspected: car.prepInspected,
                prepAccessoriesChecked: car.prepAccessoriesChecked,
                prepReadyForSale: car.prepReadyForSale
            });

            setIsTransferModalOpen(false);
            setTransferCar(null);
            void loadCars(page);
        } catch (transferError) {
            console.error("Error al transferir vehiculo:", transferError);
            alert("Error al transferir el vehiculo");
        }
    };

    const sortLabel: Record<SortOption, string> = {
        recent: "Recientes",
        priceAsc: "Precio: menor a mayor",
        priceDesc: "Precio: mayor a menor",
        yearDesc: "Ano mas nuevo"
    };

    return (
        <div className="animate-fade-in pb-24 md:pb-0">
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Inventario de Vehiculos</h2>
                    <p className="text-slate-500">Gestione el estado y ubicacion de la flota.</p>
                </div>

                <button
                    onClick={() => setIsCreateModalOpen(true)}
                    className="hidden md:inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 transition-all hover:border-blue-200 hover:bg-slate-50"
                >
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                        <Plus size={14} />
                    </span>
                    Nuevo Vehiculo
                </button>
            </div>

            <div className="md:hidden mb-4 space-y-2">
                <div className="text-xs text-slate-500 bg-white border border-slate-200 rounded-lg px-3 py-2">
                    {activeFiltersSummary}
                </div>
                <div className="text-xs text-slate-500 bg-white border border-slate-200 rounded-lg px-3 py-2">
                    Orden: {sortLabel[sortBy]}
                </div>
            </div>

            <div className="hidden md:flex flex-wrap items-center gap-3 mb-6">
                <div className="bg-white border border-slate-300 rounded-lg flex items-center px-3 py-2 shadow-sm hover:border-blue-400 transition">
                    <Filter size={16} className="text-slate-400 mr-2" />
                    <select
                        value={filters.locationId ?? ""}
                        onChange={(e) => setFilters((prev) => ({ ...prev, locationId: e.target.value ? Number(e.target.value) : null }))}
                        className="bg-transparent border-none outline-none text-sm text-slate-700 min-w-[140px] cursor-pointer"
                    >
                        <option value="">Todas las Sedes</option>
                        {locations.map((l) => (
                            <option key={l.id} value={l.id}>{l.sede}</option>
                        ))}
                    </select>
                </div>

                <div className="bg-white border border-slate-300 rounded-lg flex items-center px-3 py-2 shadow-sm hover:border-blue-400 transition">
                    <Tag size={16} className="text-slate-400 mr-2" />
                    <select
                        value={filters.brandId ?? ""}
                        onChange={(e) => setFilters((prev) => ({ ...prev, brandId: e.target.value ? Number(e.target.value) : null }))}
                        className="bg-transparent border-none outline-none text-sm text-slate-700 min-w-[120px] cursor-pointer"
                    >
                        <option value="">Todas las Marcas</option>
                        {brands.map((brand) => (
                            <option key={brand.id} value={brand.id}>{brand.name}</option>
                        ))}
                    </select>
                </div>

                <div className="bg-white border border-slate-300 rounded-lg flex items-center px-3 py-2 shadow-sm hover:border-blue-400 transition">
                    <CheckCircle2 size={16} className="text-slate-400 mr-2" />
                    <select
                        value={filters.status}
                        onChange={(e) => setFilters((prev) => ({ ...prev, status: e.target.value as CarStatus }))}
                        className="bg-transparent border-none outline-none text-sm text-slate-700 min-w-[130px] cursor-pointer"
                    >
                        <option value="">Todos los Estados</option>
                        {Object.values(CarStatus).map((status) => (
                            <option key={status} value={status}>{status}</option>
                        ))}
                    </select>
                </div>

                <div className="bg-white border border-slate-300 rounded-lg flex items-center px-3 py-2 shadow-sm hover:border-blue-400 transition">
                    <ArrowUpDown size={16} className="text-slate-400 mr-2" />
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as SortOption)}
                        className="bg-transparent border-none outline-none text-sm text-slate-700 min-w-[170px] cursor-pointer"
                    >
                        <option value="recent">Recientes</option>
                        <option value="priceAsc">Precio: menor a mayor</option>
                        <option value="priceDesc">Precio: mayor a menor</option>
                        <option value="yearDesc">Ano mas nuevo</option>
                    </select>
                </div>

                {hasActiveFilters && (
                    <button
                        onClick={clearFilters}
                        className="flex items-center px-3 py-2 text-sm text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition"
                    >
                        <RotateCcw size={14} className="mr-1" />
                        Limpiar
                    </button>
                )}
            </div>

            {loading ? (
                <div className="p-6 text-center text-slate-600">Cargando vehiculos...</div>
            ) : error ? (
                <div className="p-6 text-center text-red-600">{error}</div>
            ) : (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {sortedCars.length === 0 ? (
                            <div className="col-span-full text-center py-20 text-slate-400">
                                <CarIcon size={48} className="mx-auto mb-4 opacity-50" />
                                <p className="text-lg font-medium">No se encontraron vehiculos.</p>
                                <p className="text-sm">Intenta ajustar los filtros de busqueda.</p>
                                {hasActiveFilters && (
                                    <button onClick={clearFilters} className="mt-4 text-blue-600 hover:underline text-sm">
                                        Limpiar todos los filtros
                                    </button>
                                )}
                            </div>
                        ) : (
                            sortedCars.map((car) => (
                                <div key={car.id} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full hover:shadow-md transition group">
                                    <div className="relative h-48 bg-slate-200">
                                        <img
                                            src={car.image}
                                            alt={`${getBrandName(car.brandId)} ${car.model}`}
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute top-2 right-2 flex gap-2">
                                            <button
                                                onClick={() => handleOpenEditModal(car)}
                                                className="bg-white/90 hover:bg-white text-slate-700 p-2 rounded-full shadow-sm backdrop-blur-sm transition opacity-100 md:opacity-0 md:group-hover:opacity-100"
                                                title="Editar informacion"
                                            >
                                                <Pencil size={14} />
                                            </button>
                                            <StatusBadge status={car.status} />
                                        </div>
                                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                                            <h3 className="text-white font-bold text-lg">{getBrandName(car.brandId)} {car.model}</h3>
                                            <p className="text-white/80 text-sm">{car.year}</p>
                                        </div>
                                    </div>

                                    <div className="p-4 flex-1 flex flex-col">
                                        <div className="grid grid-cols-2 gap-y-2 text-sm text-slate-600 mb-4">
                                            <div className="flex items-center"><DollarSign size={14} className="mr-1" /> {car.price.toLocaleString()}</div>
                                            <div className="flex items-center"><CarIcon size={14} className="mr-1" /> {car.mileage} km</div>
                                            <div className="col-span-2 flex items-center text-xs text-slate-500 mt-1">
                                                <MapPin size={12} className="mr-1" />
                                                {getLocationName(car.locationId)}
                                            </div>
                                            <div className="col-span-2 flex items-center text-xs text-slate-400">
                                                <Hash size={12} className="mr-1" />
                                                VIN: {car.vin}
                                            </div>
                                            <div className="col-span-2 flex flex-wrap gap-2 mt-2">
                                                <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold ${getDocumentBadgeClass(car.soatExpiryDate)}`}>
                                                    SOAT: {car.soatExpiryDate || "sin fecha"}
                                                </span>
                                                <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold ${getDocumentBadgeClass(car.technicalReviewExpiryDate)}`}>
                                                    Rev. Tecnica: {car.technicalReviewExpiryDate || "sin fecha"}
                                                </span>
                                                <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold ${car.prepReadyForSale ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-700"}`}>
                                                    Checklist: {getChecklistProgress(car)}/4
                                                </span>
                                                <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold ${car.prepReadyForSale ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
                                                    {car.prepReadyForSale ? "Listo para venta" : "No listo"}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="mt-auto grid grid-cols-3 gap-2">
                                            <button
                                                onClick={() => handleOpenEditModal(car)}
                                                className="w-full flex items-center justify-center bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium py-2 rounded-lg transition border border-slate-300"
                                            >
                                                <Pencil size={16} className="mr-2" />
                                                Editar
                                            </button>

                                            <button
                                                onClick={() => handleOpenChecklistModal(car)}
                                                className="w-full flex items-center justify-center bg-amber-50 hover:bg-amber-100 text-amber-800 text-sm font-medium py-2 rounded-lg transition border border-amber-200"
                                            >
                                                <ClipboardCheck size={16} className="mr-2" />
                                                Checklist
                                            </button>

                                            <button
                                                onClick={() => handleOpenTransferModal(car)}
                                                className="w-full flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium py-2 rounded-lg transition border border-slate-300"
                                            >
                                                <ArrowRightLeft size={16} className="mr-2" />
                                                Transferir
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    <div className="flex justify-center mt-8 gap-3">
                        <button
                            disabled={page === 0}
                            onClick={handlePrev}
                            className="px-4 py-2 bg-slate-200 rounded disabled:opacity-40"
                        >
                            Anterior
                        </button>

                        <span className="px-4 py-2 text-sm text-slate-600">Pagina {page + 1} de {totalPages}</span>

                        <button
                            disabled={page + 1 >= totalPages}
                            onClick={handleNext}
                            className="px-4 py-2 bg-slate-200 rounded disabled:opacity-40"
                        >
                            Siguiente
                        </button>
                    </div>
                </>
            )}

            <div className="md:hidden fixed bottom-0 left-0 right-0 z-20 bg-white border-t border-slate-200 px-3 py-2 grid grid-cols-3 gap-2">
                <button
                    onClick={() => setIsMobileFiltersOpen(true)}
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700"
                >
                    <Filter size={14} />
                    Filtros
                </button>
                <button
                    onClick={() => setIsMobileSortOpen(true)}
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700"
                >
                    <ArrowUpDown size={14} />
                    Ordenar
                </button>
                <button
                    onClick={() => setIsCreateModalOpen(true)}
                    className="inline-flex items-center justify-center gap-1 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white"
                >
                    <Plus size={14} />
                    Nuevo
                </button>
            </div>

            {isMobileFiltersOpen && (
                <div className="md:hidden fixed inset-0 z-30 bg-slate-900/40">
                    <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl p-4 space-y-4">
                        <div className="flex items-center justify-between">
                            <h3 className="text-sm font-semibold text-slate-800">Filtros</h3>
                            <button onClick={() => setIsMobileFiltersOpen(false)} className="p-2 rounded-md hover:bg-slate-100">
                                <X size={16} />
                            </button>
                        </div>

                        <div className="space-y-3">
                            <label className="block text-xs text-slate-500">Sede</label>
                            <select
                                value={filters.locationId ?? ""}
                                onChange={(e) => setFilters((prev) => ({ ...prev, locationId: e.target.value ? Number(e.target.value) : null }))}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            >
                                <option value="">Todas las Sedes</option>
                                {locations.map((l) => (
                                    <option key={l.id} value={l.id}>{l.sede}</option>
                                ))}
                            </select>

                            <label className="block text-xs text-slate-500">Marca</label>
                            <select
                                value={filters.brandId ?? ""}
                                onChange={(e) => setFilters((prev) => ({ ...prev, brandId: e.target.value ? Number(e.target.value) : null }))}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            >
                                <option value="">Todas las Marcas</option>
                                {brands.map((brand) => (
                                    <option key={brand.id} value={brand.id}>{brand.name}</option>
                                ))}
                            </select>

                            <label className="block text-xs text-slate-500">Estado</label>
                            <select
                                value={filters.status}
                                onChange={(e) => setFilters((prev) => ({ ...prev, status: e.target.value as CarStatus }))}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            >
                                <option value="">Todos los Estados</option>
                                {Object.values(CarStatus).map((status) => (
                                    <option key={status} value={status}>{status}</option>
                                ))}
                            </select>
                        </div>

                        <div className="grid grid-cols-2 gap-2 pt-2">
                            <button
                                onClick={clearFilters}
                                className="rounded-lg border border-rose-200 bg-rose-50 text-rose-700 px-3 py-2 text-sm font-medium"
                            >
                                Limpiar
                            </button>
                            <button
                                onClick={() => setIsMobileFiltersOpen(false)}
                                className="rounded-lg bg-blue-600 text-white px-3 py-2 text-sm font-medium"
                            >
                                Aplicar
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {isMobileSortOpen && (
                <div className="md:hidden fixed inset-0 z-30 bg-slate-900/40">
                    <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl p-4 space-y-3">
                        <div className="flex items-center justify-between">
                            <h3 className="text-sm font-semibold text-slate-800">Ordenar por</h3>
                            <button onClick={() => setIsMobileSortOpen(false)} className="p-2 rounded-md hover:bg-slate-100">
                                <X size={16} />
                            </button>
                        </div>

                        {([
                            ["recent", "Recientes"],
                            ["priceAsc", "Precio: menor a mayor"],
                            ["priceDesc", "Precio: mayor a menor"],
                            ["yearDesc", "Ano mas nuevo"]
                        ] as [SortOption, string][]).map(([value, label]) => (
                            <button
                                key={value}
                                onClick={() => {
                                    setSortBy(value);
                                    setIsMobileSortOpen(false);
                                }}
                                className={`w-full text-left px-3 py-2 rounded-lg border text-sm ${sortBy === value ? "border-blue-300 bg-blue-50 text-blue-700" : "border-slate-200 bg-white text-slate-700"}`}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            <CarFormModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onSubmit={handleCreateCar}
                initialData={{ status: CarStatus.DISPONIBLE }}
                mode="create"
            />

            {selectedCar && (
                <CarFormModal
                    isOpen={isEditModalOpen}
                    onClose={() => {
                        setIsEditModalOpen(false);
                        setSelectedCar(null);
                    }}
                    onSubmit={handleEditCar}
                    initialData={selectedCar}
                    mode="edit"
                />
            )}

            {transferCar && (
                <TransferModal
                    isOpen={isTransferModalOpen}
                    onClose={() => {
                        setIsTransferModalOpen(false);
                        setTransferCar(null);
                    }}
                    car={transferCar}
                    onTransfer={handleTransferCar}
                />
            )}

            {checklistCar && (
                <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-[2px] flex items-center justify-center p-4">
                    <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-xl">
                        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                            <h4 className="text-base font-bold text-slate-800">Checklist de preparacion</h4>
                            <button
                                type="button"
                                onClick={() => setChecklistCar(null)}
                                className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100"
                                aria-label="Cerrar"
                            >
                                <X size={16} />
                            </button>
                        </div>
                        <div className="px-5 py-4 space-y-3">
                            <p className="text-sm text-slate-600">
                                {getBrandName(checklistCar.brandId)} {checklistCar.model}
                            </p>

                            <label className="flex items-center gap-2 text-sm text-slate-700">
                                <input
                                    type="checkbox"
                                    checked={checklistDraft.prepCleaned}
                                    onChange={(e) => setChecklistDraft((prev) => ({ ...prev, prepCleaned: e.target.checked }))}
                                />
                                Limpieza
                            </label>
                            <label className="flex items-center gap-2 text-sm text-slate-700">
                                <input
                                    type="checkbox"
                                    checked={checklistDraft.prepPhotosReady}
                                    onChange={(e) => setChecklistDraft((prev) => ({ ...prev, prepPhotosReady: e.target.checked }))}
                                />
                                Fotos
                            </label>
                            <label className="flex items-center gap-2 text-sm text-slate-700">
                                <input
                                    type="checkbox"
                                    checked={checklistDraft.prepInspected}
                                    onChange={(e) => setChecklistDraft((prev) => ({ ...prev, prepInspected: e.target.checked }))}
                                />
                                Inspeccion
                            </label>
                            <label className="flex items-center gap-2 text-sm text-slate-700">
                                <input
                                    type="checkbox"
                                    checked={checklistDraft.prepAccessoriesChecked}
                                    onChange={(e) => setChecklistDraft((prev) => ({ ...prev, prepAccessoriesChecked: e.target.checked }))}
                                />
                                Accesorios
                            </label>

                            <div className="pt-1">
                                {checklistDraft.prepCleaned
                                && checklistDraft.prepPhotosReady
                                && checklistDraft.prepInspected
                                && checklistDraft.prepAccessoriesChecked ? (
                                    <span className="inline-flex items-center rounded-full bg-emerald-100 text-emerald-700 px-2.5 py-1 text-xs font-semibold">
                                        Listo para venta
                                    </span>
                                ) : (
                                    <span className="inline-flex items-center rounded-full bg-amber-100 text-amber-700 px-2.5 py-1 text-xs font-semibold">
                                        Pendiente de preparacion
                                    </span>
                                )}
                            </div>

                            <div className="flex justify-end gap-2 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setChecklistCar(null)}
                                    className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 text-sm"
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="button"
                                    onClick={() => void handleSaveChecklist()}
                                    disabled={isSavingChecklist}
                                    className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium disabled:opacity-50"
                                >
                                    {isSavingChecklist ? "Guardando..." : "Guardar checklist"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
