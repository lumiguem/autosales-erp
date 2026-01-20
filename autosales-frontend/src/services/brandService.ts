import { apiFetch } from "./api";
import type { Brand } from "../types";

export const brandService = {
    getAll(): Promise<Brand[]> {
        return apiFetch<Brand[]>("/brands");
    },

    getById(id: string): Promise<Brand> {
        return apiFetch<Brand>(`/brands/${id}`);
    },

    create(payload: Partial<Brand>): Promise<Brand> {
        return apiFetch<Brand>("/brands", {
            method: "POST",
            body: JSON.stringify(payload)
        });
    },

    update(id: string, payload: Partial<Brand>): Promise<Brand> {
        return apiFetch<Brand>(`/brands/${id}`, {
            method: "PUT",
            body: JSON.stringify(payload)
        });
    },

    delete(id: string): Promise<boolean> {
        return apiFetch<boolean>(`/brands/${id}`, {
            method: "DELETE"
        });
    }
};
