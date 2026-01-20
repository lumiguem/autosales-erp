import { CarStatus, type Brand, type Location, type Car } from '../types';

export const MOCK_BRANDS: Brand[] = [
    { id: 1, name: 'Toyota' },
    { id: 2, name: 'Honda' },
    { id: 3, name: 'Ford' },
    { id: 4, name: 'BMW' },
    { id: 5, name: 'Mazda' },
    { id: 6, name: 'Kia' },
    { id: 7, name: 'Hyundai' },
];

export const MOCK_LOCATIONS: Location[] = [
    { id: 1, sede: 'Sede Central', direccion: 'Av. Javier Prado 1234', distrito: 'Lima' },
    { id: 2, sede: 'Sede Norte', direccion: 'Calle Los Cedros 456', distrito: 'Trujillo' },
    { id: 3, sede: 'Sede Sur', direccion: 'Av. Ejército 789', distrito: 'Arequipa' },
];

export const INITIAL_CARS: Car[] = [
    { id: 101, brandId: 1, model: 'RAV4 Hybrid', year: 2023, vin: 'JTDKN3DU2J0001', price: 38500, status: CarStatus.AVAILABLE, locationId: 1, mileage: 1200, color: 'Plata Metálico', image: 'https://picsum.photos/400/300?random=1' },
    { id: 102, brandId: 2, model: 'CR-V', year: 2022, vin: '5J6RW1H50KA002', price: 32000, status: CarStatus.RESERVED, locationId: 1, mileage: 15000, color: 'Blanco Perla', image: 'https://picsum.photos/400/300?random=2' },
    { id: 103, brandId: 3, model: 'Mustang GT', year: 2021, vin: '1FA6P8CF5L5003', price: 45000, status: CarStatus.MAINTENANCE, locationId: 2, mileage: 25000, color: 'Rojo Race', image: 'https://picsum.photos/400/300?random=3' },
    { id: 104, brandId: 4, model: 'X5', year: 2024, vin: '5UXCR6C09M9004', price: 75000, status: CarStatus.AVAILABLE, locationId: 3, mileage: 500, color: 'Negro Zafiro', image: 'https://picsum.photos/400/300?random=4' },
    { id: 105, brandId: 5, model: 'CX-5', year: 2023, vin: 'JM3KFADM0P0005', price: 29500, status: CarStatus.SOLD, locationId: 1, mileage: 8000, color: 'Gris Polimetal', image: 'https://picsum.photos/400/300?random=5' },
    { id: 106, brandId: 6, model: 'Sportage', year: 2022, vin: 'KNDPM3AC7N7006', price: 27000, status: CarStatus.AVAILABLE, locationId: 2, mileage: 18000, color: 'Azul Pacífico', image: 'https://picsum.photos/400/300?random=6' },
    { id: 107, brandId: 7, model: 'Tucson', year: 2023, vin: 'KM8J33A18P8007', price: 31000, status: CarStatus.AVAILABLE, locationId: 3, mileage: 5000, color: 'Gris Amazon', image: 'https://picsum.photos/400/300?random=7' },
];

// Helper functions for lookups
export const getBrandName = (id: number) => MOCK_BRANDS.find(b => b.id === id)?.name || 'Desconocido';
export const getLocationName = (id: number) => MOCK_LOCATIONS.find(l => l.id === id)?.sede || 'Desconocida';