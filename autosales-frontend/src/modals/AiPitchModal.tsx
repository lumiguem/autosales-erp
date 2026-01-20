import React from 'react';
import { Sparkles, X } from 'lucide-react';

interface AiPitchModalProps {
    isOpen: boolean;
    onClose: () => void;
    isLoading: boolean;
    pitch: string;
}

export const AiPitchModal: React.FC<AiPitchModalProps> = ({ isOpen, onClose, isLoading, pitch }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
                <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-4 flex justify-between items-center text-white">
                    <div className="flex items-center gap-2">
                        <Sparkles size={20} />
                        <h3 className="font-bold text-lg">Asistente de Ventas IA</h3>
                    </div>
                    <button onClick={onClose} className="hover:bg-white/20 p-1 rounded-full transition">
                        <X size={20} />
                    </button>
                </div>

                <div className="p-6 overflow-y-auto">
                    {isLoading ? (
                        <div className="flex flex-col items-center justify-center py-12">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mb-4"></div>
                            <p className="text-slate-500 animate-pulse">Analizando vehículo y generando pitch...</p>
                        </div>
                    ) : (
                        <div className="prose prose-slate max-w-none">
                            <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4 mb-4">
                                <p className="text-sm text-indigo-800 font-medium">Sugerencia de guion para cliente:</p>
                            </div>
                            <p className="text-slate-700 whitespace-pre-line leading-relaxed">
                                {pitch}
                            </p>
                        </div>
                    )}
                </div>

                <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-end">
                    <button
                        onClick={onClose}
                        className="px-6 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition"
                    >
                        Cerrar
                    </button>
                </div>
            </div>
        </div>
    );
};
