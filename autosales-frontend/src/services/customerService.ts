import { apiFetch } from "./api";
import type { Customer } from "../types";

export const customerService = {
    getAll(): Promise<Customer[]> {
        return apiFetch("/customers");
    }
};
