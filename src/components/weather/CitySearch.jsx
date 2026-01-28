import Search from '../../assets/images/icon-search.svg';

import { useEffect, useState } from "react";
import { searchCities } from "../../services/geoCodingApi";

export default function CitySearch({ onSearch }) {
    const [value, setValue] = useState("");
    const [results, setResults] = useState([]);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const delay = setTimeout(async () => {
            if (value.length < 2 || value.includes(',')) {
                setResults([]);
                return;
            }

            const cities = await searchCities(value);
            setResults(cities);
            setOpen(true);
        }, 300); // debounce simple

        return () => clearTimeout(delay);
    }, [value]);

    function selectCity(city) {
        onSearch(city.name);
        setValue("");
        setResults([]);
        setOpen(false);
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (!value.trim()) return;
        onSearch(value.trim());
        setValue("");
        setOpen(false);
    }

    return (
        <div className="relative lg:flex lg:justify-center">
            <form onSubmit={handleSubmit} className="flex flex-col gap-2 lg:flex-row lg:w-full lg:max-w-lg">
                <div className="relative w-full">
                    <span className='pointer-events-none absolute left-3 top-1/2 -translate-y-1/2'>
                        <img src={Search} alt="" className='h-5 w-5 opacity-60' />
                    </span>
                    <div className='border-2 border-transparent rounded-xl overflow-hidden p-0.5 hover:border-white transition-colors duration-300'>
                        <input
                            type="text"
                            value={value}
                            onChange={(e) => setValue(e.target.value)}
                            placeholder="Search for a place..."
                            className="w-full flex-1 rounded-lg bg-neutral-700 px-4 py-2 text-white placeholder-neutral-300 focus:outline-none pl-10"
                            onFocus={() => results.length && setOpen(true)}
                        />
                    </div>
                </div>
                <div className='p-0.5 lg:flex items-center border-2 border-transparent rounded-xl transition-colors duration-300 hover:border-blue-500 '>
                    <button
                        type="submit"
                        className="rounded-lg bg-blue-500 px-4 py-2 font-medium text-white w-full cursor-pointer"
                    >
                        Search
                    </button>
                </div>
            </form>
            {open && results.length > 0 && (
                <ul className="absolute z-10 mt-12 w-full md:max-w-lg rounded-lg bg-neutral-800 shadow-lg p-0 m-0 list-none px-2 py-2">
                    {results.map((city, index) => (
                        <li
                            key={index}
                            onClick={() => selectCity(city)}
                            className="cursor-pointer px-4 py-2 rounded-xl hover:bg-neutral-700"
                        >
                            {city.name}, {city.country}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
