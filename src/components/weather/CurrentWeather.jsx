import { useState, useEffect } from 'react';
import WeatherMetric from "./WeatherMetric";
import Skeleton from "../ui/Skeleton"; // 🔹 NUEVO

import BgTodayM from '../../assets/images/bg-today-small.svg';
import BgTodatD from '../../assets/images/bg-today-large.svg';

// Función para convertir Celsius a Fahrenheit
const celsiusToFahrenheit = (celsius) => Math.round((celsius * 9 / 5) + 32);

// Función para convertir km/h a mph
const kmhToMph = (kmh) => Math.round(kmh * 0.621371);

export default function CurrentWeather({ data, units = "metric", loading, error }) {

    const [isLargeScreen, setIsLargeScreen] = useState(window.innerWidth >= 1024);

    useEffect(() => {
        const mediaQuery = window.matchMedia('(min-width: 1024px)');
        const handleChange = (e) => setIsLargeScreen(e.matches);

        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery.removeEventListener('change', handleChange);
    }, []);

    if (error) {
        return null;
    }

    /* =====================================================
       🟡 SKELETON (ACÁ ESTÁ LA CLAVE)
    ===================================================== */
    if ((loading || !data) && !error) {
        return (
            <section className="mt-4 rounded-xl lg:w-full">
                <div className="rounded-lg p-4 lg:py-20 bg-neutral-800">
                    <div className="lg:flex lg:justify-between lg:items-center">

                        <div>
                            <Skeleton className="h-7 w-40 mb-2" />
                            <Skeleton className="h-4 w-28" />
                        </div>

                        <div className="mt-4 flex items-center gap-4 lg:mt-0">
                            <Skeleton className="h-16 w-16 rounded-full" />
                            <Skeleton className="h-12 w-20" />
                        </div>
                    </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="p-4 bg-neutral-800 rounded-lg">
                            <Skeleton className="h-4 w-20 mb-2" />
                            <Skeleton className="h-6 w-16" />
                        </div>
                    ))}
                </div>
            </section>
        );
    }

    /* =====================================================
       🟢 TU CÓDIGO REAL (NO LO TOCAMOS)
    ===================================================== */

    const today = new Date().toLocaleDateString("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
        year: "numeric",
    });




    const temperature = units === "imperial"
        ? celsiusToFahrenheit(data.temperature)
        : data.temperature;

    const apparentTemperature = units === "imperial"
        ? celsiusToFahrenheit(data.apparentTemperature)
        : data.apparentTemperature;

    const wind = units === "imperial"
        ? kmhToMph(data.wind)
        : Math.round(data.wind);

    const windUnit = units === "imperial" ? "mph" : "km/h";
    const precipitactionUnit = units === "imperial" ? "in" : "mm";

    return (
        <section className="mt-4 rounded-xl lg:w-full">
            <div
                className="bg-cover bg-center rounded-lg p-4 lg:flex lg:justify-between lg:items-center lg:py-20"
                style={{ backgroundImage: `url(${isLargeScreen ? BgTodatD : BgTodayM})` }}
            >
                <div className='lg:flex lg:flex-col lg:items-start'>
                    <h1 className="text-2xl text-center font-bold lg:text-3xl lg:text-left">
                        {data.city}
                    </h1>
                    <p className="text-sm text-center text-neutral-400 lg:text-lg">
                        {today}
                    </p>
                </div>

                <div className="mt-2 flex items-center justify-center gap-4 lg:mt-0">
                    <img
                        src={data.condition.icon}
                        alt={data.condition.label}
                        className="h-15 w-15"
                    />
                    <p className="text-5xl font-bold">{temperature}°</p>
                </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
                <WeatherMetric label="Feels Like" value={`${apparentTemperature}°`} />
                <WeatherMetric label="Humidity" value={`${data.humidity}%`} />
                <WeatherMetric label="Wind" value={`${wind} ${windUnit}`} />
                <WeatherMetric
                    label="Precipitation"
                    value={`${data.precipitation} ${precipitactionUnit}`}
                />
            </div>
        </section>
    );
}
