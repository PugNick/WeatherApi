import Skeleton from "../ui/Skeleton"; // 🔹 NUEVO

function formatDay(date) {
    const dateObj = new Date(date);
    return dateObj.toLocaleDateString("en-EN", {
        weekday: "short",
    });
}

// Función para convertir Celsius a Fahrenheit
const celsiusToFahrenheit = (celsius) =>
    Math.round((celsius * 9) / 5 + 32);

export default function DailyForecast({ forecast, units = "metric", loading, error }) {

    /* =====================================================
       🟡 SKELETON
    ===================================================== */

    if (error) {
        return null;
    }

    if ((loading || !forecast || forecast.length === 0) && !error) {
        return (
            <section className="mt-6">
                <Skeleton className="h-5 w-40 mb-3" />

                <div className="grid grid-cols-3 gap-4 lg:flex lg:justify-between">
                    {[...Array(6)].map((_, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-center rounded-lg bg-neutral-800 border-2 border-neutral-600 py-3 lg:px-2"
                        >
                            <Skeleton className="h-4 w-10 mb-3" />
                            <Skeleton className="h-12 w-12 my-3 rounded-full" />
                            <div className="flex gap-4">
                                <Skeleton className="h-4 w-8" />
                                <Skeleton className="h-4 w-8" />
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        );
    }

    /* =====================================================
       🟢 CONTENIDO REAL
    ===================================================== */

    return (
        <section className="mt-6">
            <h2 className="mb-3 text-lg font-semibold">Daily Forecast</h2>

            <div className="grid grid-cols-3 gap-4 lg:flex lg:w-full lg:justify-between">
                {forecast.map((day, index) => {
                    const max =
                        units === "imperial"
                            ? celsiusToFahrenheit(day.max)
                            : day.max;

                    const min =
                        units === "imperial"
                            ? celsiusToFahrenheit(day.min)
                            : day.min;

                    return (
                        <div
                            key={index}
                            className="flex flex-col items-center rounded-lg bg-neutral-800 border-2 border-neutral-600 py-3 lg:px-2"
                        >
                            {/* Día */}
                            <span className="w-12 capitalize text-center lg:text-xl">
                                {formatDay(day.date)}
                            </span>

                            <img
                                src={day.condition.icon}
                                alt={day.condition.label}
                                className="h-15 w-15 my-3"
                            />

                            {/* Temperaturas */}
                            <div className="flex gap-4">
                                <span className="font-medium">{max}°</span>
                                <span>{min}°</span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
