//images
import Check from '../../assets/images/icon-checkmark.svg';
import Units from '../../assets/images/icon-units.svg';
import Drop from '../../assets/images/icon-dropdown.svg';


import { useState } from "react";

export default function Dropdown({ units, onUnitsChange }) {
    const [isOpen, setIsOpen] = useState(false);

    const toggleDropdown = () => setIsOpen((prev) => !prev);

    const switchUnits = () => {
        const newUnits = units === "metric" ? "imperial" : "metric";
        onUnitsChange(newUnits);
        setIsOpen(false);
    };

    return (
        <div className="relative border-2 border-transparent p-1 rounded-xl transition-colors duration-300 hover:border-white ">
            {/* Botón principal */}
            <button
                onClick={toggleDropdown}
                className="flex items-center gap-3 px-3 py-3 bg-neutral-800  text-white rounded-lg cursor-pointer"
            >
                <img src={Units} alt="Units" className="w-4 h-4" />
                Units
                <img src={Drop} alt="Dropdown Icon" className={`h-4 w-4 transition-transform ${isOpen ? "transform rotate-180" : ""
                    }`} />
            </button>

            {/* Dropdown */}
            {isOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-neutral-800 rounded-lg shadow-lg z-50 ">

                    <div className='p-2'>
                        {/* Botón switch */}
                        <button
                            onClick={switchUnits}
                            className=" cursor-pointer px-2 py-2 text-neutral-0 border border-transparent rounded-md hover:border-white transition duration-300 w-full text-left"
                        >
                            {units === "metric"
                                ? "Switch to Imperial"
                                : "Switch to Metric"}
                        </button>
                    </div>

                    {/* Estado actual */}
                    <div className="text-sm  px-2 py-1">


                        <div>
                            <h4 className="text-neutral-300 px-2">Temperature</h4>
                            <div className="text-neutral-0">
                                <div
                                    className={`flex justify-between items-center px-2 rounded-lg
                                        ${units === "metric" ? "bg-neutral-700" : ""}`}
                                >
                                    <span className="py-3">Celsius (°C)</span>
                                    {units === "metric" && <img src={Check} alt="Check" className="w-4 h-4" />}
                                </div>

                                <div
                                    className={`flex justify-between items-center px-2 rounded-lg
                                        ${units === "imperial" ? "bg-neutral-700" : ""}`}
                                >
                                    <span className="py-3">Fahrenheit (°F)</span>
                                    {units === "imperial" && <img src={Check} alt="Check" className="w-4 h-4" />}
                                </div>

                            </div>
                        </div>
                        <hr className="bg-neutral-600 h-0.5 border-none my-3" />
                        <div>
                            <h4 className="text-neutral-300 px-2">Wind Speed</h4>
                            <div className="text-neutral-0">
                                <div
                                    className={`flex justify-between items-center px-2 rounded-lg
                                        ${units === "metric" ? "bg-neutral-700" : ""}`}
                                >
                                    <span className="py-3">km/h</span>
                                    {units === "metric" && <img src={Check} alt="Check" className="w-4 h-4" />}
                                </div>
                                <div
                                    className={`flex justify-between items-center px-2 rounded-lg
                                        ${units === "imperial" ? "bg-neutral-600" : ""}`}
                                >
                                    <span className="py-3">mph</span>
                                    {units === "imperial" && <img src={Check} alt="Check" className="w-4 h-4" />}
                                </div>
                            </div>
                        </div>
                        <hr className="bg-neutral-600 h-0.5 border-none my-3" />
                        <div>
                            <h4 className="text-neutral-300 px-2">Precipitation</h4>
                            <div className="text-neutral-0">
                                <div
                                    className={`flex justify-between items-center px-2 rounded-lg
                                        ${units === "metric" ? "bg-neutral-700" : ""}`}
                                >
                                    <span className="py-3">Milimeteres (mm)</span>
                                    {units === "metric" && <img src={Check} alt="Check" className="w-4 h-4" />}
                                </div>
                                <div
                                    className={`flex justify-between items-center  px-2 rounded-lg
                                        ${units === "imperial" ? "bg-neutral-700" : ""}`}
                                >
                                    <span className="py-3">Inches (in)</span>
                                    {units === "imperial" && <img src={Check} alt="Check" className="w-4 h-4" />}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
