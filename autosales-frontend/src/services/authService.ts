import type {LoginRequestDto, LoginResponseDto} from "../types";

// Default to localhost:8080 if not specified in environment variables
const API_URL = (import.meta as any).env.VITE_API_URL || 'http://localhost:8080';

export const authService = {
    login: async (credentials: LoginRequestDto): Promise<LoginResponseDto> => {
        try {
            const response = await fetch(`${API_URL}/public/api/auth/login`, {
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

            const data: LoginResponseDto = await response.json();

            // Save token to localStorage for persistence
            localStorage.setItem('accessToken', data.accessToken);
            localStorage.setItem('refreshToken', data.refreshToken);

            return data;
        } catch (error) {
            console.error("Login error:", error);
            throw error;
        }
    },

    logout: () => {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
    },

    isAuthenticated: (): boolean => {
        return !!localStorage.getItem('accessToken');
    }
};