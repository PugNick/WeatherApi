import { useState } from "react";
import DaySelector from "./DaySelector";
import Skeleton from "../ui/Skeleton"; // 🔹 NUEVO

export default function HourlyForecast({
    hourly,
    hourlyByDay,
    units = "metric",
    loading
}) {

    /* =====================================================
       🟡 SKELETON (SIN LÓGICA)
    ===================================================== */
    if (loading) {
        return (
            <section className="mt-4 bg-neutral-800 p-4 rounded-lg lg:w-2xs">
                <Skeleton className="h-5 w-40 mb-4" />

                <div className="flex flex-col gap-3 overflow-y-auto max-h-[680px] lg:max-h-[496px]">
                    {[...Array(8)].map((_, index) => (
                        <div
                            key={index}
                            className="rounded-xl p-3 flex justify-between items-center bg-neutral-700 border-2 border-neutral-600"
                        >
                            <div className="flex items-center gap-3">
                                <Skeleton className="h-8 w-8 rounded-full" />
                                <Skeleton className="h-4 w-14" />
                            </div>
                            <Skeleton className="h-6 w-10" />
                        </div>
                    ))}
                </div>
            </section>
        );
    }

    /* =====================================================
       🟢 CÓDIGO REAL (TU CÓDIGO ORIGINAL)
    ===================================================== */

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayKey = today.toISOString().split("T")[0];

    const now = new Date();
    const currentHour = now.getHours();

    const [selectedDate, setSelectedDate] = useState(todayKey);

    const displayHourly = hourlyByDay?.[selectedDate] || hourly || [];

    if (!displayHourly || displayHourly.length === 0) return null;

    const celsiusToFahrenheit = (celsius) =>
        Math.round((celsius * 9) / 5 + 32);

    return (
        <section className="mt-4 bg-neutral-800 p-4 rounded-lg lg:w-2xs">
            <div className="flex justify-between items-center">
                <h2 className="mb-3 text-lg font-semibold">Hourly Forecast</h2>

                <DaySelector
                    hourlyByDay={hourlyByDay}
                    selectedDate={selectedDate}
                    onDateChange={setSelectedDate}
                />
            </div>

            <div className="flex flex-col gap-3 overflow-y-auto max-h-[680px] lg:max-h-[496px]">
                {displayHourly.map((hour, index) => {
                    const time = new Date(hour.time).toLocaleTimeString("en-US", {
                        hour: "numeric",
                        hour12: true,
                    });

                    const temperature =
                        units === "imperial"
                            ? celsiusToFahrenheit(hour.temperature)
                            : hour.temperature;

                    const hourFromData = new Date(hour.time).getHours();
                    const isCurrentHour =
                        selectedDate === todayKey && hourFromData === currentHour;

                    return (
                        <div
                            key={index}
                            className={`rounded-xl p-3 flex justify-between items-center border-2 border-neutral-600 ${isCurrentHour ? "bg-neutral-900" : "bg-neutral-700"
                                }`}
                        >
                            <div className="flex items-center gap-3">
                                <div className="h-8 w-8 flex items-center justify-center">
                                    <img
                                        src={hour.condition.icon}
                                        alt={hour.condition.label}
                                        className="h-8 w-8"
                                    />
                                </div>
                                <p className="text-lr">{time}</p>
                            </div>

                            <p className="text-xl">{temperature}°</p>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
