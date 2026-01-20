export enum CarStatus {
    DISPONIBLE = 'DISPONIBLE',
    RESERVADO = 'RESERVADO',
    MANTENIMIENTO = 'MANTENIMIENTO',
    VENDIDO = 'VENDIDO'
}

export interface Brand {
    id: number;
    name: string;
}

export interface Location {
    id: number;
    sede: string;
    direccion: string;
    distrito: string;
}

export interface Car {
    id: number;
    model: string;
    year: number;
    vin: string;
    price: number;
    color: string;
    mileage: number;
    brandId: number; // Relación con Brand
    brandName: any;
    image: string;
    locationId: number; // Relación con Location
    status: CarStatus;
}

export interface User {
    id: string;
    name: string;
    email: string;
    role: 'admin' | 'sales';
    token?: string;
}

// Auth Types based on Spring Boot Controller
export interface LoginRequestDto {
    username: string; // Mapped from email
    password: string;
}

export interface LoginResponseDto {
    accessToken: string;
    refreshToken: string;
    accessTtlSeconds: number;
}

export interface Sale {
    id: number;
    carId: number;
    price: number;
    customerName: string;
    customerDni: string;
    saleDate: string;
    userId: string;
}

export interface SaleDetail {
    saleId: number;
    customerId: number;
    customerName: string;
    brandId: number;
    brandName: string;
    year: string;
    carId: number;
    carModel: string;
    usuarioId: number;
    userName: string;
    totalPrice: number;   // BigDecimal → number
    saleDate: string;     // LocalDateTime → ISO string
}

export interface SaleCreate {
    saleDate: string;
    totalPrice: number;
    carId: number;
    customerId: number;
    usuarioId: number;
}


export interface Customer {
    id: number;
    name: string;
    lastname: string;
    dni: string;
    phone: string;
    email: string;
    address: string;
    company: string;
}



