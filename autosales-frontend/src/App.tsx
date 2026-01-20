import { useState, useEffect } from 'react';
import { Building2, Settings } from 'lucide-react';

import {CarStatus, type Location, type Car, type User, type Brand, type Sale} from './types';
import { generateSalesPitch } from './services/geminiService.ts';
import { authService } from './services/authService';

// Services reales
import { brandService } from './services/brandService.ts';
import { carService } from './services/carService';
import { locationService } from './services/locationService';
import { saleService } from "./services/saleService";

// Components
import { LoginForm } from './components/LoginForm';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';

// Views
import { DashboardView } from './views/DashboardView';
import { InventoryView } from './views/InventoryView';
import { SalesView } from "./views/SalesView";


// Modals
import { CarFormModal } from './modals/CarFormModal';
import { TransferModal } from './modals/TransferModal';
import { AiPitchModal } from './modals/AiPitchModal';

import { Chatbot } from './components/Chatbot';

const EMPTY_CAR_FORM: Omit<Car, 'id'> = {
    brandId: 0,
    model: '',
    year: new Date().getFullYear(),
    vin: '',
    price: 0,
    status: CarStatus.DISPONIBLE,
    locationId: 0,
    mileage: 0,
    color: '',
    image: 'https://picsum.photos/400/300?random=' + Math.floor(Math.random() * 1000),
};

export default function App() {
    // State: User & Nav
    const [user, setUser] = useState<User | null>(null);
    const [currentView, setCurrentView] =
        useState<'dashboard' | 'inventory' | 'sales' | 'branches' | 'settings'>('dashboard');

    // State: Data
    const [cars, setCars] = useState<Car[]>([]);
    const [brands, setBrands] = useState<Brand[]>([]);
    const [locations, setLocations] = useState<Location[]>([]);
    const [sales, setSales] = useState<Sale[]>([]);


    // Filters
    const [filters, setFilters] = useState({
        locationId: null as number | null,
        status: '' as CarStatus | '',
        brandId: null as number | null
    });

    // Selection & Modals
    const [selectedCar, setSelectedCar] = useState<Car | null>(null);
    const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);

    // AI
    const [aiPitch, setAiPitch] = useState<string>('');
    const [isAiLoading, setIsAiLoading] = useState(false);
    const [isAiModalOpen, setIsAiModalOpen] = useState(false);

    // Create/Edit Modals
    const [isCarFormOpen, setIsCarFormOpen] = useState(false);
    const [formMode, setFormMode] = useState<'create' | 'edit'>('create');
    const [formData, setFormData] = useState<Partial<Car>>(EMPTY_CAR_FORM);

    // LOGIN
    const handleLogin = async (email: string, password: string) => {
        const response = await authService.login({ username: email, password });

        const loggedUser: User = {
            id: 'u1',
            name: email.split('@')[0],
            email,
            role: 'admin',
            token: response.accessToken
        };

        localStorage.setItem("token", response.accessToken);

        setUser(loggedUser);
    };

    const handleLogout = () => {
        authService.logout();
        setUser(null);
    };

    // LOAD DATA AFTER LOGIN
    useEffect(() => {
        if (!user) return;

        const loadData = async () => {
            try {
                const [brandsRes, locationsRes, carsRes, salesRes] = await Promise.all([
                    brandService.getAll(),
                    locationService.getAll(),
                    carService.getAll(),
                    saleService.getAll()
                ]);

                setBrands(brandsRes);
                setLocations(locationsRes);
                setCars(carsRes);
                setSales(salesRes);

            } catch (error) {
                console.error("Error loading initial data", error);
            }
        };

        loadData();
    }, [user]);


    // --- HANDLERS ---
    const handleStatusChange = (carId: number, newStatus: CarStatus) => {
        setCars(prev => prev.map(v => v.id === carId ? { ...v, status: newStatus } : v));
    };

    const handleTransfer = (carId: number, targetLocationId: number) => {
        setCars(prev => prev.map(v => v.id === carId ? { ...v, locationId: targetLocationId } : v));
    };

    const handleGeneratePitch = async (car: Car) => {
        setSelectedCar(car);
        setIsAiLoading(true);
        setIsAiModalOpen(true);
        setAiPitch('');

        const brandName = brands.find(b => b.id === car.brandId)?.name || "Marca";
        const pitch = await generateSalesPitch(car, brandName);

        setAiPitch(pitch);
        setIsAiLoading(false);
    };


    // --- CREATE / EDIT MODALS ---
    const openCreateModal = () => {
        setFormMode('create');
        setFormData(EMPTY_CAR_FORM);
        setIsCarFormOpen(true);
    };

    const openEditModal = (car: Car) => {
        setFormMode('edit');
        setFormData({ ...car });
        setIsCarFormOpen(true);
    };

    const openTransferModal = (car: Car) => {
        setSelectedCar(car);
        setIsTransferModalOpen(true);
    };

    // SUBMIT CREATE / EDIT
    const handleFormSubmit = (data: Partial<Car>, mode: 'create' | 'edit') => {
        if (mode === 'create') {
            const newCar: Car = {
                ...(data as Car),
                id: Math.floor(Math.random() * 1000000),
            };

            setCars(prev => [newCar, ...prev]);
        } else {
            if (!data.id) return;

            setCars(prev =>
                prev.map(v => (v.id === data.id ? { ...(data as Car) } : v))
            );
        }

        setIsCarFormOpen(false);
    };


    // --- RENDER ---
    if (!user) return <LoginForm onLogin={handleLogin} />;

    const getTitle = () => {
        switch (currentView) {
            case 'dashboard': return 'Dashboard General';
            case 'inventory': return 'Inventario';
            case 'branches': return 'Gestión de Sedes';
            case 'settings': return 'Configuración';
            default: return '';
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex">

            <Sidebar
                currentView={currentView}
                setCurrentView={setCurrentView}
                onLogout={handleLogout}
            />

            <main className="flex-1 flex flex-col h-screen overflow-hidden">
                <Header title={getTitle()} user={user} />

                <div className="flex-1 overflow-auto p-8 bg-slate-50">
                    {currentView === 'dashboard' && (
                        <DashboardView
                            cars={cars}
                            onViewInventoryWithFilter={(locationId) => {
                                setFilters(prev => ({ ...prev, locationId, status: '', brandId: null }));
                                setCurrentView('inventory');
                            }}
                        />
                    )}

                    {currentView === 'sales' && (
                        <SalesView
                            sales={sales}
                            cars={cars}
                        />
                    )}


                    {currentView === 'inventory' && (
                        <InventoryView
                            cars={cars}
                            brands={brands}
                            locations={locations}
                            filters={filters}
                            setFilters={setFilters}
                            onOpenCreateModal={openCreateModal}
                            onOpenEditModal={openEditModal}
                            onStatusChange={handleStatusChange}
                            onGeneratePitch={handleGeneratePitch}
                            onOpenTransferModal={openTransferModal}
                        />
                    )}

                    {currentView === 'branches' && (
                        <div className="flex flex-col items-center justify-center h-full text-slate-400">
                            <Building2 size={64} className="mb-4 opacity-50" />
                            <h2 className="text-xl font-medium text-slate-600">Gestión de Sedes</h2>
                            <p>Próximamente: Administración detallada de sucursales.</p>
                        </div>
                    )}

                    {currentView === 'settings' && (
                        <div className="flex flex-col items-center justify-center h-full text-slate-400">
                            <Settings size={64} className="mb-4 opacity-50" />
                            <h2 className="text-xl font-medium text-slate-600">Configuración</h2>
                            <p>Próximamente: Gestión de usuarios y preferencias.</p>
                        </div>
                    )}
                </div>
            </main>

            {/* Modals */}
            <CarFormModal
                isOpen={isCarFormOpen}
                onClose={() => setIsCarFormOpen(false)}
                onSubmit={handleFormSubmit}
                initialData={formData}
                mode={formMode}
            />

            <TransferModal
                isOpen={isTransferModalOpen}
                onClose={() => setIsTransferModalOpen(false)}
                car={selectedCar}
                onTransfer={handleTransfer}
            />

            <AiPitchModal
                isOpen={isAiModalOpen}
                onClose={() => setIsAiModalOpen(false)}
                isLoading={isAiLoading}
                pitch={aiPitch}
            />

            {/* Chatbot flotante */}
            <Chatbot />
        </div>
    );
}
