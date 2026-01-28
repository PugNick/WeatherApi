export async function searchCities(query) {
    if (!query || query.length < 2) return [];

    const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
            query
        )}&count=5&language=es`
    );

    const data = await res.json();

    if (!data.results) return [];

    return data.results.map((city) => ({
        name: city.name,
        country: city.country,
        latitude: city.latitude,
        longitude: city.longitude,
    }));
}
