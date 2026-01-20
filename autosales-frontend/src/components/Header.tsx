import React from 'react';
import { Search } from 'lucide-react';
import type { User } from '../types';

interface HeaderProps {
    title: string;
    user: User;
}

export const Header: React.FC<HeaderProps> = ({ title, user }) => {
    return (
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shadow-sm z-10">
            <h1 className="text-xl font-bold text-slate-800 flex items-center capitalize">
                {title}
            </h1>
            <div className="flex items-center gap-4">
                <div className="hidden sm:flex items-center bg-slate-100 rounded-full px-4 py-1.5 border border-slate-200">
                    <Search size={16} className="text-slate-400 mr-2" />
                    <input type="text" placeholder="Buscar..." className="bg-transparent border-none outline-none text-sm w-48 text-slate-700" />
                </div>
                <div className="h-8 w-8 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold text-sm">
                    {user.name.charAt(0)}
                </div>
            </div>
        </header>
    );
};