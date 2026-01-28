import { useState } from "react";

import AppContainer from "./components/layout/AppContainer";
import Header from "./components/layout/Header";
import CurrentWeather from "./components/weather/CurrentWeather";
import CitySearch from "./components/weather/CitySearch";
import DailyForecast from "./components/weather/DailyForecast";
import HourlyForecast from "./components/weather/HourlyForecast";
import API_Error from "./components/weather/API_Error";
import useWeather from "./hooks/useWeather";
import useGeolocation from "./hooks/useGeolocation";
import InlineError from "./components/ui/InlineError";

function App() {

  const [city, setCity] = useState(null);
  const [units, setUnits] = useState("metric");
  const [retryCount, setRetryCount] = useState(0);
  const { coordinates, loading: locationLoading, error: locationError } = useGeolocation();
  const showLocationError = locationError && !city;

  // Usar geolocalización por defecto, o ciudad si se especifica
  const { data, loading, error } = useWeather(city, coordinates, retryCount);

  const handleRetry = () => {
    setRetryCount(prev => prev + 1);
  };

  return (
    <AppContainer>
      <Header units={units} onUnitsChange={setUnits} />
      <CitySearch onSearch={setCity} />

      {showLocationError && <InlineError message={locationError} />}
      {error && <API_Error onRetry={handleRetry} />}
      <>
        <div className="lg:flex lg:justify-center lg:gap-8 lg:items-start">
          <div className="lg:w-full lg:max-w-2xl">
            <CurrentWeather data={data} units={units} loading={loading} error={error} />
            <DailyForecast forecast={data?.daily} units={units} loading={loading} error={error} />
          </div>
          <div className="lg:flex lg:items-start">
            <HourlyForecast
              hourly={data?.hourly}
              hourlyByDay={data?.hourlyByDay}
              units={units}
              loading={loading}
            />
          </div>
        </div>
      </>
    </AppContainer>
  );
}
export default App;
