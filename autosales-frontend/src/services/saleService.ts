import { apiFetch } from "./api";
import type {Sale, SaleCreate, SaleDetail} from "../types";

// MISMO Page<T> que carService
export interface Page<T> {
    content: T[];
    totalElements: number;
    totalPages: number;
    size: number;
    number: number;
}

export const saleService = {

    // 🔹 Entidad simple (si la necesitas)
    getAll(): Promise<Sale[]> {
        return apiFetch("/sales");
    },

    // 🔹 DTO paginado (SaleDetailDTO)
    getPaged(page: number = 0, size: number = 10): Promise<Page<SaleDetail>> {
        return apiFetch(`/sales/details?page=${page}&size=${size}`);
    },

    getById(id: string): Promise<Sale> {
        return apiFetch(`/sales/${id}`);
    },

    create(payload: SaleCreate): Promise<Sale> {
        return apiFetch(`/sales`, {
            method: "POST",
            body: JSON.stringify(payload)
        });
    },


    update(id: string, payload: Partial<Sale>): Promise<Sale> {
        return apiFetch(`/sales/${id}`, {
            method: "PUT",
            body: JSON.stringify(payload)
        });
    },

    delete(id: string): Promise<boolean> {
        return apiFetch(`/sales/${id}`, { method: "DELETE" });
    }
};
