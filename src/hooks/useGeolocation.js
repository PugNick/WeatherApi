import { useEffect, useState } from "react";

export default function useGeolocation() {
    const [coordinates, setCoordinates] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Verificar si el navegador soporta geolocalización
        if (!navigator.geolocation) {
            setError("Your browser does not support geolocation.");
            setLoading(false);
            return;
        }

        // Solicitar permisos de ubicación
        navigator.geolocation.getCurrentPosition(
            (position) => {
                // ✅ Usuario concedió permisos
                const { latitude, longitude } = position.coords;
                setCoordinates({ latitude, longitude });
                setError(null);
                setLoading(false);
            },
            (error) => {
                // ❌ Usuario rechazó o hubo error
                let errorMessage = "Unable to access your location.";

                if (error.code === error.PERMISSION_DENIED) {
                    errorMessage = "Location permission denied. Please use manual search.";
                } else if (error.code === error.POSITION_UNAVAILABLE) {
                    errorMessage = "Location unavailable.";
                } else if (error.code === error.TIMEOUT) {
                    errorMessage = "Location request timed out.";
                }

                setError(errorMessage);
                setLoading(false);
            },
            {
                timeout: 10000, // 10 segundos máximo
            }
        );
    }, []);

    return { coordinates, loading, error };
}
