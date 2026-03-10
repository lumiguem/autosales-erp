import { apiFetch } from "./api";
import type { Quote, QuoteCreate, QuoteStatus, QuoteVersion } from "../types";

export interface Page<T> {
    content: T[];
    totalElements: number;
    totalPages: number;
    size: number;
    number: number;
}

export interface QuoteFilters {
    leadId?: number;
    customerId?: number;
    carId?: number;
    status?: QuoteStatus;
    from?: string;
    to?: string;
}

export const quoteService = {
    getPaged(page = 0, size = 10, filters: QuoteFilters = {}): Promise<Page<Quote>> {
        const params = new URLSearchParams();
        params.set("page", String(page));
        params.set("size", String(size));

        if (filters.leadId) params.set("leadId", String(filters.leadId));
        if (filters.customerId) params.set("customerId", String(filters.customerId));
        if (filters.carId) params.set("carId", String(filters.carId));
        if (filters.status) params.set("status", filters.status);
        if (filters.from) params.set("from", filters.from);
        if (filters.to) params.set("to", filters.to);

        return apiFetch<Page<Quote>>(`/quotes/paged?${params.toString()}`);
    },

    getById(id: number): Promise<Quote> {
        return apiFetch<Quote>(`/quotes/${id}`);
    },

    create(payload: QuoteCreate): Promise<Quote> {
        return apiFetch<Quote>("/quotes", {
            method: "POST",
            body: JSON.stringify(payload)
        });
    },

    createVersion(quoteId: number, payload: Partial<QuoteVersion>): Promise<QuoteVersion> {
        return apiFetch<QuoteVersion>(`/quotes/${quoteId}/versions`, {
            method: "POST",
            body: JSON.stringify(payload)
        });
    },

    updateStatus(quoteId: number, status: QuoteStatus, reason?: string): Promise<Quote> {
        return apiFetch<Quote>(`/quotes/${quoteId}/status`, {
            method: "PATCH",
            body: JSON.stringify({ status, reason })
        });
    },

    accept(quoteId: number, payload: { customerId?: number; usuarioId: number; saleDate?: string }): Promise<void> {
        return apiFetch<void>(`/quotes/${quoteId}/accept`, {
            method: "POST",
            body: JSON.stringify(payload)
        });
    }
};
