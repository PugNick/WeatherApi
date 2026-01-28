import { useEffect, useState } from "react";
import { getWeatherByCity, getWeatherByCoordinates } from "../services/weatherApi";

export default function useWeather(city, coordinates, retryCount = 0) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function loadWeather() {
            try {
                setLoading(true);
                setError(null);
                setData(null);

                let result;
                if (city) {
                    // Buscar por nombre de ciudad
                    result = await getWeatherByCity(city);
                } else if (coordinates) {
                    // Usar coordenadas de geolocalización
                    result = await getWeatherByCoordinates(coordinates.latitude, coordinates.longitude);
                } else {
                    // No hay ciudad ni coordenadas
                    throw new Error("Por favor selecciona una ciudad o activa la geolocalización");
                }

                setData(result);
            } catch (err) {
                setError(err.message || "No se pudo obtener el clima");
            } finally {
                setLoading(false);
            }
        }

        // Solo cargar si tenemos city o coordinates
        if (city || coordinates) {
            loadWeather();
        }
    }, [city, coordinates, retryCount]);

    return { data, loading, error };
}
