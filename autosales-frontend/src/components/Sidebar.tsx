import React from 'react';
import { Car, LayoutDashboard, Building2, Settings, LogOut, DollarSign, UserRoundSearch } from 'lucide-react';

type ViewType = 'dashboard' | 'inventory' | 'sales' | 'leads' | 'lead-detail' | 'branches' | 'settings';

interface SidebarProps {
    currentView: ViewType;
    setCurrentView: (view: ViewType) => void;
    onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView, onLogout }) => {
    return (
        <aside className="w-64 bg-slate-900 text-slate-300 flex-shrink-0 hidden md:flex flex-col">
            <div className="h-16 flex items-center px-6 border-b border-slate-800">
                <Car className="text-blue-500 mr-2" />
                <span className="font-bold text-white text-lg">AutoSales Force</span>
            </div>
            <nav className="flex-1 px-4 py-6 space-y-2">
                <button
                    onClick={() => setCurrentView('dashboard')}
                    className={`w-full flex items-center px-4 py-3 rounded-lg transition ${currentView === 'dashboard' ? 'bg-blue-600/10 text-blue-400' : 'hover:bg-slate-800'}`}
                >
                    <LayoutDashboard size={20} className="mr-3" />
                    <span className="font-medium">Dashboard</span>
                </button>
                <button
                    onClick={() => setCurrentView('inventory')}
                    className={`w-full flex items-center px-4 py-3 rounded-lg transition ${currentView === 'inventory' ? 'bg-blue-600/10 text-blue-400' : 'hover:bg-slate-800'}`}
                >
                    <Car size={20} className="mr-3" />
                    <span className="font-medium">Inventario</span>
                </button>
                <button
                    onClick={() => setCurrentView('sales')}
                    className={`w-full flex items-center px-4 py-3 rounded-lg transition ${
                        currentView === 'sales'
                            ? 'bg-blue-600/10 text-blue-400'
                            : 'hover:bg-slate-800'
                    }`}
                >
                    <DollarSign size={20} className="mr-3" />
                    <span className="font-medium">Ventas</span>
                </button>
                <button
                    onClick={() => setCurrentView('leads')}
                    className={`w-full flex items-center px-4 py-3 rounded-lg transition ${
                        currentView === 'leads' || currentView === 'lead-detail'
                            ? 'bg-blue-600/10 text-blue-400'
                            : 'hover:bg-slate-800'
                    }`}
                >
                    <UserRoundSearch size={20} className="mr-3" />
                    <span className="font-medium">Leads</span>
                </button>
                <button
                    onClick={() => setCurrentView('branches')}
                    className={`w-full flex items-center px-4 py-3 rounded-lg transition ${currentView === 'branches' ? 'bg-blue-600/10 text-blue-400' : 'hover:bg-slate-800'}`}
                >
                    <Building2 size={20} className="mr-3" />
                    <span className="font-medium">Sedes</span>
                </button>
                <button
                    onClick={() => setCurrentView('settings')}
                    className={`w-full flex items-center px-4 py-3 rounded-lg transition ${currentView === 'settings' ? 'bg-blue-600/10 text-blue-400' : 'hover:bg-slate-800'}`}
                >
                    <Settings size={20} className="mr-3" />
                    <span className="font-medium">Configuración</span>
                </button>
            </nav>
            <div className="p-4 border-t border-slate-800">
                <button onClick={onLogout} className="flex items-center px-4 py-2 text-slate-400 hover:text-white transition w-full">
                    <LogOut size={20} className="mr-3" />
                    <span>Cerrar Sesión</span>
                </button>
            </div>
        </aside>
    );
};
