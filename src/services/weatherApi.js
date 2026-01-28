import { WEATHER_CODES } from "./weatherCodes";

/**
 * 🔹 Obtiene lat/lon desde el nombre de la ciudad
 * (ESTA PARTE YA ESTABA BIEN, NO SE TOCA)
 */
async function getCoordinates(city) {
    const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
            city
        )}&count=1&language=es&format=json`
    );

    const data = await res.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("Ciudad no encontrada");
    }

    const place = data.results[0];

    return {
        name: place.name,
        latitude: place.latitude,
        longitude: place.longitude,
        country: place.country,
    };
}

/**
 * 🔹 Obtiene el nombre de la ciudad desde coordenadas (reverse geocoding)
 */
async function getCityNameByCoordinates(latitude, longitude) {
    try {
        // Intentar con un servicio de reverse geocoding alternativo
        const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&language=es&zoom=10&addressdetails=1`,
            {
                headers: {
                    'Accept': 'application/json'
                }
            }
        );

        if (res.ok) {
            const data = await res.json();
            const address = data.address || {};
            const city = address.city || address.town || address.village || "Tu ubicación";
            const country = address.country || "Desconocido";

            return {
                name: city,
                country: country,
            };
        }
    } catch (error) {
        console.warn("No se pudo obtener el nombre de la ciudad:", error);
    }

    // Fallback: retornar un nombre genérico
    return {
        name: "Tu ubicación actual",
        country: "Desconocido",
    };
}

/**
 * 🔹 Función auxiliar para obtener el clima dados lat/lon
 */
async function getWeatherData(coords) {
    // ======================================================
    // Pedimos 8 días para asegurar 7 días completos
    // ======================================================
    const params = new URLSearchParams({
        latitude: coords.latitude,
        longitude: coords.longitude,
        current:
            "temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,apparent_temperature,precipitation",
        hourly: "temperature_2m,weather_code",
        daily: "temperature_2m_max,temperature_2m_min,weather_code,precipitation_sum",
        timezone: "auto",
        forecast_days: 8,
    });

    const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?${params.toString()}`
    );

    if (!res.ok) {
        throw new Error("Error al obtener datos del clima");
    }

    const data = await res.json();
    const { current, daily, hourly } = data;

    // ======================================================
    // 🔸 DAILY FORECAST
    // ======================================================
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const endDate = new Date(today);
    endDate.setDate(today.getDate() + 7);

    const dailyForecast = daily.time
        .map((date, index) => {
            const code = daily.weather_code[index];

            return {
                date,
                dateObj: new Date(date),
                max: Math.round(daily.temperature_2m_max[index]),
                min: Math.round(daily.temperature_2m_min[index]),
                code,
                condition:
                    WEATHER_CODES[code] ?? {
                        label: "Clima desconocido",
                        icon: WEATHER_CODES[3].icon,
                    },
            };
        })
        .filter(day => day.dateObj >= today && day.dateObj < endDate);

    // ======================================================
    // 🔸 HOURLY FORECAST (Agrupado por día, 7 días - todas las horas desde las 00:00)
    // ======================================================
    const sevenDaysLater = new Date(today);
    sevenDaysLater.setDate(sevenDaysLater.getDate() + 7);

    // Obtener todas las horas de los próximos 7 días (desde hoy a las 00:00)
    const allHourlyData = hourly.time
        .map((time, index) => {
            const code = hourly.weather_code[index];
            const timeObj = new Date(time);

            return {
                time,
                timeObj,
                temperature: Math.round(hourly.temperature_2m[index]),
                code,
                condition:
                    WEATHER_CODES[code] ?? {
                        label: "Clima desconocido",
                        icon: WEATHER_CODES[3].icon,
                    },
            };
        })
        .filter(hour => hour.timeObj >= today && hour.timeObj < sevenDaysLater);

    // Agrupar por día (formato YYYY-MM-DD)
    const hourlyByDay = {};
    allHourlyData.forEach(hour => {
        const dateKey = hour.time.split('T')[0]; // Extrae YYYY-MM-DD
        if (!hourlyByDay[dateKey]) {
            hourlyByDay[dateKey] = [];
        }
        hourlyByDay[dateKey].push(hour);
    });

    // Forecast del día actual (primera clave)
    const todayKey = today.toISOString().split('T')[0];
    const hourlyForecast = hourlyByDay[todayKey] || [];



    // ======================================================
    // 🔸 CURRENT WEATHER
    // ======================================================
    const currentCondition =
        WEATHER_CODES[current.weather_code] ?? {
            label: "Clima desconocido",
            icon: WEATHER_CODES[3].icon,
        };

    return {
        city: `${coords.name}, ${coords.country}`,
        temperature: Math.round(current.temperature_2m),
        apparentTemperature: Math.round(current.apparent_temperature),
        humidity: current.relative_humidity_2m,
        wind: Math.round(current.wind_speed_10m),
        precipitation: current.precipitation,
        condition: currentCondition,
        daily: dailyForecast,
        hourly: hourlyForecast,
        hourlyByDay,
    };
}

/**
 * 🔹 Clima por nombre de ciudad
 */
export async function getWeatherByCity(city) {
    const coords = await getCoordinates(city);
    return getWeatherData(coords);
}

/**
 * 🔹 Clima por coordenadas (geolocalización)
 */
export async function getWeatherByCoordinates(latitude, longitude) {
    const cityInfo = await getCityNameByCoordinates(latitude, longitude);
    const coords = {
        latitude,
        longitude,
        name: cityInfo.name,
        country: cityInfo.country,
    };
    return getWeatherData(coords);
}
