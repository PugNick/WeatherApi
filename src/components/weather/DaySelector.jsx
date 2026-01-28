import Drop from '../../assets/images/icon-dropdown.svg';

import { useState } from "react";

export default function DaySelector({ hourlyByDay, selectedDate, onDateChange }) {
    const [isOpen, setIsOpen] = useState(false);

    if (!hourlyByDay || Object.keys(hourlyByDay).length === 0) return null;

    // Obtener las fechas en orden
    const dates = Object.keys(hourlyByDay).sort();

    const formatDay = (dateString) => {
        const [year, month, day] = dateString.split('-').map(Number);
        const dateToCheck = new Date(year, month - 1, day);

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        // Determinar si es hoy, mañana, o mostrar el día
        if (dateToCheck.getTime() === today.getTime()) {
            return "Today";
        } else if (dateToCheck.getTime() === tomorrow.getTime()) {
            return "Tomorrow";
        } else {
            return dateToCheck.toLocaleDateString("en-EN", {
                weekday: "long",
            });
        }
    };

    const handleSelectDate = (date) => {
        onDateChange(date);
        setIsOpen(false);
    };

    return (
        <div className="mb-4 relative">
            {/* Botón dropdown */}
            <div className='border-2 border-transparent p-1 rounded-xl hover:border-white'>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="cursor-pointer px-4 py-2 rounded-lg bg-neutral-600 text-white font-semibold  transition-colors text-left flex justify-between items-center "
                >
                    <span>{formatDay(selectedDate)}</span>
                    <img src={Drop} alt="Dropdown Icon" className={`h-4 w-4 ml-2 transition-transform ${isOpen ? "transform rotate-180" : ""
                        }`} />
                </button>
            </div>

            {/* Panel dropdown en vertical */}
            {isOpen && (
                <div className=" w-[200px] absolute top-full  right-0 mt-2 bg-neutral-700 rounded-lg shadow-lg z-10 p-2 border-2 border-neutral-600">
                    {dates.map((date) => (
                        <button
                            key={date}
                            onClick={() => handleSelectDate(date)}
                            className={`w-full px-4 py-2 text-left transition-colors ${selectedDate === date
                                ? "bg-neutral-600 text-white font-semibold"
                                : "bg-neutral-700 text-neutral-100 hover:bg-neutral-600"
                                } ${dates.indexOf(date) === 0 ? "rounded-lg" : ""} ${dates.indexOf(date) === dates.length - 1 ? "rounded-b-lg" : ""
                                }`}
                        >
                            {formatDay(date)}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
