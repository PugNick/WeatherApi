import drizzle from '../assets/images/weather/icon-drizzle.webp';
import fog from '../assets/images/weather/icon-fog.webp';
import overcast from '../assets/images/weather/icon-overcast.webp';
import partlyCloudy from '../assets/images/weather/icon-partly-cloudy.webp';
import rain from '../assets/images/weather/icon-rain.webp';
import snow from '../assets/images/weather/icon-snow.webp';
import storm from '../assets/images/weather/icon-storm.webp';
import sunny from '../assets/images/weather/icon-sunny.webp';




export const WEATHER_CODES = {
    // ☀️ Despejado
    0: {
        label: "Despejado",
        icon: sunny,
    },

    // 🌤 Mayormente despejado / parcialmente nublado
    1: {
        label: "Mayormente despejado",
        icon: partlyCloudy,
    },
    2: {
        label: "Parcialmente nublado",
        icon: partlyCloudy,
    },

    // ☁️ Nublado
    3: {
        label: "Nublado",
        icon: overcast,
    },

    // 🌫 Niebla
    45: {
        label: "Niebla",
        icon: fog,
    },
    48: {
        label: "Niebla con escarcha",
        icon: fog,
    },

    // 🌦 Llovizna
    51: {
        label: "Llovizna leve",
        icon: drizzle,
    },

    // 🌧 Lluvia
    61: {
        label: "Lluvia leve",
        icon: rain,
    },
    63: {
        label: "Lluvia moderada",
        icon: rain,
    },
    65: {
        label: "Lluvia intensa",
        icon: rain,
    },

    // ❄️ Nieve
    71: {
        label: "Nieve leve",
        icon: snow,
    },

    // 🌧 Chubascos
    80: {
        label: "Chubascos leves",
        icon: drizzle,
    },

    // ⛈ Tormenta
    95: {
        label: "Tormenta",
        icon: storm,
    },
};
