import type {LoginRequestDto, LoginResponseDto} from "../types";

// Default to localhost:8080 if not specified in environment variables
const API_URL = (import.meta as any).env.VITE_API_URL || 'http://localhost:8080';

interface ApiEnvelope<T> {
    data: T;
}

const parseLoginResponse = (payload: unknown): LoginResponseDto => {
    const maybeEnvelope = payload as Partial<ApiEnvelope<unknown>> | null;
    const data = (maybeEnvelope && typeof maybeEnvelope === "object" && "data" in maybeEnvelope)
        ? maybeEnvelope.data
        : payload;
    const response = (data ?? {}) as Partial<LoginResponseDto> & { accessTtlSeconds?: number };

    if (!response.accessToken || !response.refreshToken) {
        throw new Error("Respuesta de autenticacion invalida");
    }

    return {
        accessToken: response.accessToken,
        refreshToken: response.refreshToken,
        expiresIn: response.expiresIn ?? response.accessTtlSeconds ?? 0,
        userId: response.userId
    };
};

export const authService = {
    login: async (credentials: LoginRequestDto): Promise<LoginResponseDto> => {
        try {
            const response = await fetch(`${API_URL}/api/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(credentials),
            });

            if (!response.ok) {
                if (response.status === 401 || response.status === 403) {
                    throw new Error('Credenciales inválidas');
                }
                throw new Error('Error en el servidor');
            }

            const payload = await response.json();
            const data = parseLoginResponse(payload);

            // Save token to localStorage for persistence
            localStorage.setItem('accessToken', data.accessToken);
            localStorage.setItem('refreshToken', data.refreshToken);
            if (typeof data.userId === "number") {
                localStorage.setItem('userId', String(data.userId));
            } else {
                localStorage.removeItem('userId');
            }

            return data;
        } catch (error) {
            console.error("Login error:", error);
            throw error;
        }
    },

    logout: () => {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('userId');
        localStorage.removeItem('token');
    },

    isAuthenticated: (): boolean => {
        return !!localStorage.getItem('accessToken');
    },

    getCurrentUserId: (): number | null => {
        const rawUserId = localStorage.getItem("userId");
        if (!rawUserId) return null;
        const parsed = Number(rawUserId);
        return Number.isNaN(parsed) ? null : parsed;
    }
};
