import { CheckCircle2, AlertCircle, Clock, DollarSign } from 'lucide-react';
import { CarStatus } from '../types';
import { formatEnumLabel } from '../utils/formatters';


export const StatusBadge = ({ status }: { status: CarStatus }) => {

    const styles = {
        [CarStatus.DISPONIBLE]: 'bg-green-100 text-green-700 border-green-200',
        [CarStatus.RESERVADO]: 'bg-yellow-100 text-yellow-700 border-yellow-200',
        [CarStatus.MANTENIMIENTO]: 'bg-red-100 text-red-700 border-red-200',
        [CarStatus.VENDIDO]: 'bg-slate-200 text-slate-600 border-slate-300',
    };

    const icons = {
        [CarStatus.DISPONIBLE]: <CheckCircle2 size={14} className="mr-1" />,
        [CarStatus.RESERVADO]: <Clock size={14} className="mr-1" />,
        [CarStatus.MANTENIMIENTO]: <AlertCircle size={14} className="mr-1" />,
        [CarStatus.VENDIDO]: <DollarSign size={14} className="mr-1" />,
    };

    return (
        <span className={`flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[status]}`}>
      {icons[status]}
            {formatEnumLabel(status)}
    </span>
    );
};
