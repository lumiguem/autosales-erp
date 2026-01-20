import { apiFetch } from "./api";
import type { Location } from "../types";

export const locationService = {
    getAll(): Promise<Location[]> {
        return apiFetch<Location[]>("/locations");
    },

    getById(id: string): Promise<Location> {
        return apiFetch<Location>(`/locations/${id}`);
    },

    create(payload: Partial<Location>): Promise<Location> {
        return apiFetch<Location>("/locations", {
            method: "POST",
            body: JSON.stringify(payload)
        });
    },

    update(id: string, payload: Partial<Location>): Promise<Location> {
        return apiFetch<Location>(`/locations/${id}`, {
            method: "PUT",
            body: JSON.stringify(payload)
        });
    },

    delete(id: string): Promise<boolean> {
        return apiFetch<boolean>(`/locations/${id}`, {
            method: "DELETE"
        });
    }
};
