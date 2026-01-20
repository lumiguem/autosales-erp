/*
import { useEffect, useState } from "react";
import { carService, type Page } from "../services/carService";
import type { Car } from "../types";

const InventoryView = () => {
    const [cars, setCars] = useState<Car[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [page, setPage] = useState(0);
    const [size] = useState(10); // puedes cambiar el tamaño si deseas

    // Datos de paginación
    const [totalPages, setTotalPages] = useState(0);

    // 🔹 Cargar autos paginados
    const fetchCars = async () => {
        try {
            setLoading(true);

            const data: Page<Car> = await carService.getPaged(page, size);
            setCars(data.content);
            setTotalPages(data.totalPages);
            setError(null);

        } catch (err) {
            setError("Error al cargar vehículos.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCars();
    }, [page]);

    // 🔹 Cambiar de página
    const handlePrev = () => {
        if (page > 0) setPage(page - 1);
    };

    const handleNext = () => {
        if (page < totalPages - 1) setPage(page + 1);
    };

    return (
        <div className="p-6">
            <h2 className="text-xl font-bold mb-4">Inventario de Vehículos</h2>

            {loading && <p className="text-blue-600">Cargando autos...</p>}
            {error && <p className="text-red-500">{error}</p>}

            {!loading && !error && (
                <>
                    {/!* Tabla *!/}
                    <table className="w-full border-collapse border border-gray-300">
                        <thead>
                        <tr className="bg-gray-100">
                            <th className="border p-2">ID</th>
                            <th className="border p-2">Modelo</th>
                            <th className="border p-2">Año</th>
                            <th className="border p-2">Color</th>
                            <th className="border p-2">Precio</th>
                        </tr>
                        </thead>

                        <tbody>
                        {cars.map(car => (
                            <tr key={car.id}>
                                <td className="border p-2">{car.id}</td>
                                <td className="border p-2">{car.model}</td>
                                <td className="border p-2">{car.year}</td>
                                <td className="border p-2">{car.color}</td>
                                <td className="border p-2">${car.price}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>

                    {/!* Paginación *!/}
                    <div className="flex justify-between mt-4">
                        <button
                            onClick={handlePrev}
                            disabled={page === 0}
                            className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
                        >
                            Anterior
                        </button>

                        <span>Página {page + 1} de {totalPages}</span>

                        <button
                            onClick={handleNext}
                            disabled={page >= totalPages - 1}
                            className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
                        >
                            Siguiente
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default InventoryView;
*/
