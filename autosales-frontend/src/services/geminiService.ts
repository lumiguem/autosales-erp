import { GoogleGenAI } from "@google/genai";
import type { Car } from "../types";

const ai = new GoogleGenAI({
    apiKey: import.meta.env.VITE_API_KEY
});

export const generateSalesPitch = async (car: Car, brandName: string): Promise<string> => {
    try {
        const prompt = `
      Actúa como un vendedor de autos de lujo senior con 20 años de experiencia.
      Genera un discurso de venta corto, persuasivo y emocionante (máximo 3 párrafos) para el siguiente vehículo.
      Resalta sus mejores cualidades para convencer a un cliente potencial.
      
      Detalles del vehículo:
      - Marca: ${brandName}
      - Modelo: ${car.model}
      - Año: ${car.year}
      - VIN: ${car.vin}
      - Kilometraje: ${car.mileage} km
      - Color: ${car.color}
      - Precio: $${car.price.toLocaleString()}
      - Estado actual: ${car.status}
      
      Usa emojis moderados. El tono debe ser profesional pero entusiasta.
    `;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: { temperature: 0.7 }
        });

        return response.text || "No se pudo generar el discurso de venta.";
    } catch (error) {
        console.error("Error generating pitch:", error);
        return "Ocurrió un error al conectar con el asistente de IA. Por favor intenta más tarde.";
    }
};
