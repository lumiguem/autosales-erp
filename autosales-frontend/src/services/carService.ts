import { apiFetch } from "./api";
import {type Car, CarStatus} from "../types";

// Tipo para representar la respuesta paginada de Spring
export interface Page<T> {
    content: T[];
    totalElements: number;
    totalPages: number;
    size: number;
    number: number;
}

export const carService = {
    getAll(): Promise<Car[]> {
        return apiFetch("/cars");
    },

    // 🔹 Nuevo método: obtener autos paginados
    getPaged(page: number = 0, size: number = 10): Promise<Page<Car>> {
        return apiFetch(`/cars/paged?page=${page}&size=${size}`);
    },

    getById(id: number | string): Promise<Car> {
        return apiFetch(`/cars/${id}`);
    },

    getAvailable(): Promise<Car[]> {
        return apiFetch(`/cars?status=${CarStatus.DISPONIBLE}`);
    },

    create(payload: Partial<Car>): Promise<Car> {
        return apiFetch(`/cars`, {
            method: "POST",
            body: JSON.stringify(payload)
        });
    },

    update(id: number | string, payload: Partial<Car>): Promise<Car> {
        return apiFetch(`/cars/${id}`, {
            method: "PUT",
            body: JSON.stringify(payload)
        });
    },

    delete(id: number | string): Promise<boolean> {
        return apiFetch(`/cars/${id}`, { method: "DELETE" });
    }
};
