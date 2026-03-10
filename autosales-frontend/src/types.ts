export const CarStatus = {
    DISPONIBLE: "DISPONIBLE",
    RESERVADO: "RESERVADO",
    MANTENIMIENTO: "MANTENIMIENTO",
    VENDIDO: "VENDIDO"
} as const;
export type CarStatus = (typeof CarStatus)[keyof typeof CarStatus];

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
    brandName?: string;
    image: string;
    locationId: number; // Relación con Location
    status: CarStatus;
    soatNumber?: string;
    soatExpiryDate?: string;
    technicalReviewNumber?: string;
    technicalReviewExpiryDate?: string;
    prepCleaned?: boolean;
    prepPhotosReady?: boolean;
    prepInspected?: boolean;
    prepAccessoriesChecked?: boolean;
    prepReadyForSale?: boolean;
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
    expiresIn: number;
    userId?: number;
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

export type LeadStatus = "NEW" | "CONTACTED" | "QUALIFIED" | "CONVERTED" | "LOST";
export type LeadActivityType = "CALL" | "WHATSAPP" | "EMAIL";
export type LeadTaskPriority = "LOW" | "MEDIUM" | "HIGH";

export interface Lead {
    id: number;
    name: string;
    lastname: string;
    dni: string;
    phone: string;
    email: string;
    address: string;
    company: string;
    source: string;
    status: LeadStatus;
    createdAt?: string;
}

export interface LeadActivity {
    id: number;
    leadId: number;
    type: LeadActivityType;
    comment: string;
    createdAt: string;
}

export interface LeadActivityCreate {
    type: LeadActivityType;
    comment: string;
}

export interface LeadStatusEvent {
    id: number;
    leadId: number;
    fromStatus: LeadStatus;
    toStatus: LeadStatus;
    createdAt: string;
}

export interface LeadTask {
    id: number;
    leadId: number;
    title: string;
    dueDate?: string | null;
    priority: LeadTaskPriority;
    done: boolean;
    createdAt: string;
}

export interface LeadTaskCreate {
    title: string;
    dueDate?: string | null;
    priority: LeadTaskPriority;
}

export interface LeadCreate {
    name: string;
    lastname: string;
    dni: string;
    phone: string;
    email: string;
    address: string;
    company: string;
    source: string;
    status: LeadStatus;
}

export type QuoteStatus = "DRAFT" | "SENT" | "ACCEPTED" | "REJECTED" | "EXPIRED" | "CANCELLED";
export type QuoteItemType = "VEHICLE" | "FEE" | "DISCOUNT" | "ACCESSORY";

export interface QuoteItem {
    id?: number;
    itemType: QuoteItemType;
    description: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
}

export interface QuoteVersion {
    id: number;
    version: number;
    subtotal: number;
    discountAmount: number;
    taxAmount: number;
    feesAmount: number;
    totalAmount: number;
    notes?: string;
    createdBy?: number;
    createdAt: string;
    items: QuoteItem[];
}

export interface Quote {
    id: number;
    leadId: number;
    leadName?: string;
    leadLastname?: string;
    customerId: number | null;
    carId: number;
    carBrandName?: string;
    carModel?: string;
    carYear?: number;
    status: QuoteStatus;
    versionCurrent: number;
    validUntil: string | null;
    createdAt: string;
    updatedAt: string;
    subtotal: number;
    discountAmount: number;
    taxAmount: number;
    feesAmount: number;
    totalAmount: number;
    versions: QuoteVersion[];
}

export interface QuoteCreate {
    leadId: number;
    customerId?: number;
    carId: number;
    createdBy?: number;
    validUntil?: string | null;
    subtotal: number;
    discountAmount?: number;
    taxAmount?: number;
    feesAmount?: number;
    totalAmount: number;
    notes?: string;
}



