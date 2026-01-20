    import React, { useEffect, useState } from "react";
    import {CarFormModal} from "../modals/CarFormModal.tsx";
    import { TransferModal } from "../modals/TransferModal";
    import {
        Car as CarIcon, MapPin, Filter, CheckCircle2, Tag, RotateCcw,
        Plus, Pencil, DollarSign, Sparkles, ArrowRightLeft, Hash
    } from "lucide-react";
    import { CarStatus, type Car } from "../types";
    import { StatusBadge } from "../components/StatusBadge";
    //import { formatEnumLabel } from '../utils/formatters';
    import { carService, type Page } from "../services/carService";
    import { brandService } from "../services/brandService";
    import { locationService } from "../services/locationService";
    
    interface InventoryViewProps {
        // Callbacks / handlers (manténlos como estaban)
        onOpenCreateModal: () => void;
        onOpenEditModal: (car: Car) => void;
        onStatusChange: (carId: number, status: CarStatus) => void;
        onGeneratePitch: (car: Car) => void;
        onOpenTransferModal: (car: Car) => void;
    }
    
    export const InventoryView: React.FC<InventoryViewProps> = ({

                                                                    onGeneratePitch,

                                                                }) => {
    
        // --- filtros y estado de paginación (interno) ---
        const [filters, setFilters] = useState({
            locationId: null as number | null,
            status: "" as CarStatus | "",
            brandId: null as number | null
        });
    
        const [page, setPage] = useState(0);
        const [size] = useState(12); // elementos por página (ajústalo)
        const [totalPages, setTotalPages] = useState(0);
        const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
        const [isEditModalOpen, setIsEditModalOpen] = useState(false);
        const [selectedCar, setSelectedCar] = useState<Car | null>(null);
        const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);
        const [transferCar, setTransferCar] = useState<Car | null>(null);




        // --- datos ---
        const [cars, setCars] = useState<Car[]>([]);
        const [brands, setBrands] = useState<{ id: number; name: string }[]>([]);
        const [locations, setLocations] = useState<{ id: number; sede: string }[]>([]);
    
        const [loading, setLoading] = useState(false);
        const [error, setError] = useState<string | null>(null);
    
        // --- helpers para obtener nombre de marca / sede desde arrays cargados ---
        const getBrandName = (brandId?: number | null) =>
            brands.find(b => b.id === brandId)?.name ?? "Sin marca";
    
        const getLocationName = (locationId?: number | null) =>
            locations.find(l => l.id === locationId)?.sede ?? "Sin sede";
    
        // --- cargar marcas y sedes (una vez) ---
        useEffect(() => {
            const loadLookups = async () => {
                try {
                    const [b, l] = await Promise.all([
                        brandService.getAll(),
                        locationService.getAll()
                    ]);
                    setBrands(b);
                    setLocations(l);
                } catch (err) {
                    console.error("Error cargando marcas/sedes", err);
                    // no bloqueamos la UI, sólo informamos
                }
            };
            loadLookups();
        }, []);
    
        // --- función para cargar autos paginados según página y filtros ---
        const loadCars = async (currentPage: number) => {
            setLoading(true);
            setError(null);
    
            try {
                // Llamamos al backend paginado. Si quieres, puedes extender carService.getPaged
                // para aceptar parámetros de filtro y hacer el filtrado en backend.
                const data: Page<Car> = await carService.getPaged(currentPage, size);
                // Si vas a filtrar en backend, pásale brand/location/status como query params.
                // Aquí aplicamos filtros en frontend a data.content
                let pageContent = data.content ?? [];
    
                // Aplicar filtros locales (si es necesario)
                if (filters.locationId) {
                    pageContent = pageContent.filter(c => c.locationId === filters.locationId);
                }
                if (filters.brandId) {
                    pageContent = pageContent.filter(c => c.brandId === filters.brandId);
                }
                if (filters.status) {
                    pageContent = pageContent.filter(c => c.status === filters.status);
                }
    
                setCars(pageContent);
                setTotalPages(data.totalPages ?? 1);
            } catch (err) {
                console.error(err);
                setError("Error al cargar vehículos desde el servidor.");
                setCars([]);
                setTotalPages(0);
            } finally {
                setLoading(false);
            }
        };
    
        // --- cargar autos cuando cambie página ---
        useEffect(() => {
            loadCars(page);
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [page]);
    
        // --- reiniciar página cuando cambien filtros (para buena UX) ---
        useEffect(() => {
            // Si prefieres que el filtrado se haga en backend, aquí debes llamar a loadCars(0)
            // con parámetros de filtro (modificar carService.getPaged). Por ahora:
            setPage(0);
            // recarga la página 0
            loadCars(0);
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [filters.locationId, filters.brandId, filters.status]);
    
        // --- filtrado local (para mostrar "No hay results" cuando aplica) ---
        const filteredCars = cars; // ya aplicados en loadCars para esta implementación
    
        const clearFilters = () => {
            setFilters({ locationId: null, status: "", brandId: null });
        };
    
        const hasActiveFilters = Boolean(filters.locationId || filters.brandId || filters.status);
    
        // --- paginación local (botones) ---
        const handlePrev = () => {
            if (page > 0) setPage(p => p - 1);
        };
        const handleNext = () => {
            if (page + 1 < totalPages) setPage(p => p + 1);
        };
    
        const handleCreateCar = async (
            formData: Partial<Car>,
            mode: "create" | "edit"
        ) => {
            if (mode !== "create") return;
    
            try {
                console.log("Creando vehículo:", formData);
    
                await carService.create({
                    ...formData,
                    status: formData.status ?? CarStatus.DISPONIBLE
                });
    
                setIsCreateModalOpen(false);
    
                // 🔁 recargar la página actual
                loadCars(page);
    
            } catch (error) {
                console.error("Error al crear vehículo:", error);
                alert("Error al guardar el vehículo");
            }
        };
        const handleOpenEditModal = (car: Car) => {
            setSelectedCar(car);
            setIsEditModalOpen(true);
        };

        const handleEditCar = async (
            formData: Partial<Car>,
            mode: "create" | "edit"
        ) => {
            if (mode !== "edit" || !selectedCar) return;

            try {
                console.log("Editando vehículo:", formData);

                await carService.update(selectedCar.id, {
                    ...formData,
                    status: formData.status ?? selectedCar.status
                });

                setIsEditModalOpen(false);
                setSelectedCar(null);

                // 🔁 refrescar lista
                loadCars(page);

            } catch (error) {
                console.error("Error al editar vehículo:", error);
                alert("Error al actualizar el vehículo");
            }
        };

        const handleOpenTransferModal = (car: Car) => {
            setTransferCar(car);
            setIsTransferModalOpen(true);
        };

        const handleTransferCar = async (carId: number, targetLocationId: number) => {
            const car = cars.find(c => c.id === carId);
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
                    locationId: targetLocationId // 🔥 EL CAMBIO REAL
                });

                setIsTransferModalOpen(false);
                setTransferCar(null);

                loadCars(page); // 🔁 refrescar lista
            } catch (error) {
                console.error("Error al transferir vehículo:", error);
                alert("Error al transferir el vehículo");
            }
        };

        return (
            <div className="animate-fade-in">
                <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-6">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">Inventario de Vehículos</h2>
                        <p className="text-slate-500">Gestione el estado y ubicación de la flota.</p>
                    </div>
    
                    <div className="flex flex-wrap items-center gap-3">
    
                        {/* Add Vehicle Button */}
                        <button
                            onClick={() => setIsCreateModalOpen(true)}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-sm flex items-center transition font-medium mr-2"
                        >
    
                        <Plus size={18} className="mr-2" />
                            Nuevo Vehículo
                        </button>
    
                        {/* Location Filter */}
                        <div className="bg-white border border-slate-300 rounded-lg flex items-center px-3 py-2 shadow-sm hover:border-blue-400 transition">
                            <Filter size={16} className="text-slate-400 mr-2" />
                            <select
                                value={filters.locationId ?? ""}
                                onChange={(e) => setFilters(prev => ({ ...prev, locationId: e.target.value ? Number(e.target.value) : null }))}
                                className="bg-transparent border-none outline-none text-sm text-slate-700 min-w-[140px] cursor-pointer"
                            >
                                <option value="">Todas las Sedes</option>
                                {locations.map(l => (
                                    <option key={l.id} value={l.id}>{l.sede}</option>
                                ))}
                            </select>
                        </div>
    
                        {/* Brand Filter */}
                        <div className="bg-white border border-slate-300 rounded-lg flex items-center px-3 py-2 shadow-sm hover:border-blue-400 transition">
                            <Tag size={16} className="text-slate-400 mr-2" />
                            <select
                                value={filters.brandId ?? ""}
                                onChange={(e) => setFilters(prev => ({ ...prev, brandId: e.target.value ? Number(e.target.value) : null }))}
                                className="bg-transparent border-none outline-none text-sm text-slate-700 min-w-[120px] cursor-pointer"
                            >
                                <option value="">Todas las Marcas</option>
                                {brands.map(brand => (
                                    <option key={brand.id} value={brand.id}>{brand.name}</option>
                                ))}
                            </select>
                        </div>
    
                        {/* Status Filter */}
                        <div className="bg-white border border-slate-300 rounded-lg flex items-center px-3 py-2 shadow-sm hover:border-blue-400 transition">
                            <CheckCircle2 size={16} className="text-slate-400 mr-2" />
                            <select
                                value={filters.status}
                                onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value as CarStatus }))}
                                className="bg-transparent border-none outline-none text-sm text-slate-700 min-w-[130px] cursor-pointer"
                            >
                                <option value="">Todos los Estados</option>
                                {Object.values(CarStatus).map(status => (
                                    <option key={status} value={status}>{status}</option>
                                ))}
                            </select>
                        </div>
    
                        {/* Clear Filter Button */}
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
                </div>
    
                {/* contenido */}
                {loading ? (
                    <div className="p-6 text-center text-slate-600">Cargando vehículos...</div>
                ) : error ? (
                    <div className="p-6 text-center text-red-600">{error}</div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {filteredCars.length === 0 ? (
                                <div className="col-span-full text-center py-20 text-slate-400">
                                    <CarIcon size={48} className="mx-auto mb-4 opacity-50" />
                                    <p className="text-lg font-medium">No se encontraron vehículos.</p>
                                    <p className="text-sm">Intenta ajustar los filtros de búsqueda.</p>
                                    {hasActiveFilters && (
                                        <button
                                            onClick={clearFilters}
                                            className="mt-4 text-blue-600 hover:underline text-sm"
                                        >
                                            Limpiar todos los filtros
                                        </button>
                                    )}
                                </div>
                            ) : (
                                filteredCars.map(car => (
                                    <div key={car.id} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full hover:shadow-md transition group">
                                        <div className="relative h-48 bg-slate-200">
                                            <img
                                                src={car.image}
                                                alt={`${getBrandName(car.brandId)} ${car.model}`}
                                                className="w-full h-full object-cover"
                                            />
                                            <div className="absolute top-2 right-2 flex gap-2">
                                                {/* Edit Button on Card */}
                                                <button
                                                    onClick={() => handleOpenEditModal(car)}
                                                    className="bg-white/90 hover:bg-white text-slate-700 p-1 rounded-full shadow-sm backdrop-blur-sm transition opacity-0 group-hover:opacity-100"
                                                    title="Editar información"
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
                                                <div className="flex items-center"><DollarSign size={14} className="mr-1"/> {car.price.toLocaleString()}</div>
                                                <div className="flex items-center"><CarIcon size={14} className="mr-1"/> {car.mileage} km</div>
                                                <div className="col-span-2 flex items-center text-xs text-slate-500 mt-1">
                                                    <MapPin size={12} className="mr-1" />
                                                    {getLocationName(car.locationId)}
                                                </div>
                                                <div className="col-span-2 flex items-center text-xs text-slate-400">
                                                    <Hash size={12} className="mr-1" />
                                                    VIN: {car.vin}
                                                </div>
                                            </div>
    
                                            {/* Status Select */}
 {/*                                           <div className="mb-4">
                                                <label className="block text-xs font-semibold text-slate-500 mb-1 uppercase tracking-wider">Estado</label>
                                                <select
                                                    value={car.status}
                                                    onChange={(e) => onStatusChange(car.id, e.target.value as CarStatus)}
                                                    className="w-full text-sm border-slate-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50 p-2 border"
                                                >
                                                    {Object.values(CarStatus).map(status => (
                                                        <option key={status} value={status}>{formatEnumLabel(status)}</option>
                                                    ))}
                                                </select>
                                            </div>*/}
    
                                            <div className="mt-auto space-y-2">
                                                <button
                                                    onClick={() => onGeneratePitch(car)}
                                                    className="w-full flex items-center justify-center bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-sm font-medium py-2 rounded-lg transition shadow-sm"
                                                >
                                                    <Sparkles size={16} className="mr-2" />
                                                    Generar Pitch IA
                                                </button>
    
                                                <button
                                                    onClick={() => handleOpenTransferModal(car)}
                                                    className="w-full flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium py-2 rounded-lg transition border border-slate-300"
                                                >
                                                    <ArrowRightLeft size={16} className="mr-2" />
                                                    Transferir Sede
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
    
                        {/* PAGINACIÓN */}
                        <div className="flex justify-center mt-8 gap-3">
                            <button
                                disabled={page === 0}
                                onClick={handlePrev}
                                className="px-4 py-2 bg-slate-200 rounded disabled:opacity-40"
                            >
                                Anterior
                            </button>
    
                            <span className="px-4 py-2 text-sm text-slate-600">
                                Página {page + 1} de {totalPages}
                            </span>
    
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



            </div>
        );
    };
