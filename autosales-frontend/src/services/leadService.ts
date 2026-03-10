import { apiFetch } from "./api";
import type { Lead, LeadActivity, LeadActivityCreate, LeadCreate, LeadStatus, LeadStatusEvent, LeadTask, LeadTaskCreate } from "../types";

export interface Page<T> {
    content: T[];
    totalElements: number;
    totalPages: number;
    size: number;
    number: number;
}

export interface LeadPagedFilters {
    search?: string;
    status?: LeadStatus | "";
    source?: string;
}

export const leadService = {
    getPaged(page = 0, size = 10, filters: LeadPagedFilters = {}): Promise<Page<Lead>> {
        const params = new URLSearchParams();
        params.set("page", String(page));
        params.set("size", String(size));

        const search = filters.search?.trim();
        if (search) params.set("search", search);

        if (filters.status) params.set("status", filters.status);

        const source = filters.source?.trim();
        if (source) params.set("source", source);

        return apiFetch<Page<Lead>>(`/leads/paged?${params.toString()}`);
    },

    getById(id: number): Promise<Lead> {
        return apiFetch<Lead>(`/leads/${id}`);
    },

    updateStatus(id: number, status: LeadStatus): Promise<Lead> {
        return apiFetch<Lead>(`/leads/${id}/status`, {
            method: "PATCH",
            body: JSON.stringify({ status })
        });
    },

    getActivities(leadId: number): Promise<LeadActivity[]> {
        return apiFetch<LeadActivity[]>(`/leads/${leadId}/activities`);
    },

    createActivity(leadId: number, payload: LeadActivityCreate): Promise<LeadActivity> {
        return apiFetch<LeadActivity>(`/leads/${leadId}/activities`, {
            method: "POST",
            body: JSON.stringify(payload)
        });
    },

    getStatusEvents(leadId: number): Promise<LeadStatusEvent[]> {
        return apiFetch<LeadStatusEvent[]>(`/leads/${leadId}/status-events`);
    },

    getTasks(leadId: number): Promise<LeadTask[]> {
        return apiFetch<LeadTask[]>(`/leads/${leadId}/tasks`);
    },

    createTask(leadId: number, payload: LeadTaskCreate): Promise<LeadTask> {
        return apiFetch<LeadTask>(`/leads/${leadId}/tasks`, {
            method: "POST",
            body: JSON.stringify(payload)
        });
    },

    updateTaskDone(leadId: number, taskId: number, done: boolean): Promise<LeadTask> {
        return apiFetch<LeadTask>(`/leads/${leadId}/tasks/${taskId}`, {
            method: "PATCH",
            body: JSON.stringify({ done })
        });
    },

    deleteTask(leadId: number, taskId: number): Promise<void> {
        return apiFetch<void>(`/leads/${leadId}/tasks/${taskId}`, {
            method: "DELETE"
        });
    },

    create(payload: LeadCreate): Promise<Lead> {
        return apiFetch<Lead>("/leads", {
            method: "POST",
            body: JSON.stringify(payload)
        });
    }
};
