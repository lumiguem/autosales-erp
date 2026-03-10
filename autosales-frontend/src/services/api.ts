// Cambia esta URL por la de tu backend
export const API_BASE_URL = "http://localhost:8080/api";

/**
 * Función genérica para todas las peticiones al backend.
 * Estándar para manejar errores, headers, JSON, tokens, etc.
 */
export async function apiFetch<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const token = localStorage.getItem("accessToken"); // opcional

    const config: RequestInit = {
        headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...(options.headers || {})
        },
        ...options,
    };

    const res = await fetch(`${API_BASE_URL}${endpoint}`, config);

    if (!res.ok) {
        const errorText = await res.text();
        console.error("API Error:", res.status, errorText);
        throw new Error(`API error: ${res.status}`);
    }

    if (res.status === 204) {
        return null as T;
    }

    const json = await res.json();

    // La API debe devolver { data: ... }
    return json.data;
}
