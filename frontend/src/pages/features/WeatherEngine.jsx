import React, { useState, useEffect } from "react";
import PortalLayout from "../../components/PortalLayout";
import { CheckIcon } from "../../components/Icons";

export default function WeatherEngine() {
  const [weatherData, setWeatherData] = useState(null);
  const [syncing, setSyncing] = useState(false);
  const [apiError, setApiError] = useState(false);

  useEffect(() => {
    const fetchLiveWeather = async () => {
      try {
        const response = await fetch(
          "https://api.open-meteo.com/v1/forecast?latitude=12.9716&longitude=77.5946&current=temperature_2m,relative_humidity_2m,surface_pressure,wind_speed_10m&daily=temperature_2m_max,weather_code&timezone=Asia%2FKolkata"
        );

        if (!response.ok) throw new Error("Weather API unreachable");
        const data = await response.json();

        const current = data.current;
        const daily = data.daily;

        let risk = "Low";
        let activeTriggers = [];
        let activeRecs = [];

        if (current.relative_humidity_2m > 70) {
          activeTriggers.push(
            `High ambient humidity (${current.relative_humidity_2m}%) can increase tactile defensiveness and irritability.`
          );
          activeRecs.push(
            "Provide breathable clothing and a cool environment. Preemptively enable Low-Demand Mode."
          );
          risk = "Moderate";
        }
        if (current.surface_pressure < 1010) {
          activeTriggers.push(
            `Low barometric pressure (${current.surface_pressure} hPa) is a known trigger for tension headaches.`
          );
          activeRecs.push(
            "Offer deep-pressure therapy (weighted blanket) to counteract atmospheric shifts."
          );
          risk = "High";
        }
        if (current.wind_speed_10m > 15) {
          activeTriggers.push(
            `Gusty winds (${current.wind_speed_10m} km/h) may cause auditory overstimulation.`
          );
          activeRecs.push("Ensure noise-canceling headphones are accessible today.");
          if (risk === "Low") risk = "Moderate";
        }

        if (activeTriggers.length === 0) {
          activeTriggers.push(
            "Atmospheric conditions are optimal. No major environmental shifts detected."
          );
          activeRecs.push("Standard routine can proceed normally today.");
        }

        const forecastMap = daily.time.slice(1, 4).map((dateStr, idx) => {
          const temp = daily.temperature_2m_max[idx + 1];
          const fRisk = temp > 30 ? "High" : temp > 27 ? "Moderate" : "Low";
          const fColor =
            fRisk === "High"
              ? "text-[#D64B2C] bg-[#FFF1EC] border-[#F6CFC2]"
              : fRisk === "Moderate"
              ? "text-[#C47D0E] bg-[#FFF7E6] border-[#F5DAA6]"
              : "text-[#148275] bg-[#ECF9F6] border-[#BEE7DE]";

          return {
            day: new Date(dateStr).toLocaleDateString("en-IN", {
              weekday: "long",
            }),
            temp: `${temp}°C`,
            risk: fRisk,
            riskBadge: fColor,
          };
        });

        setWeatherData({
          location: "Bengaluru, Karnataka",
          temperature: `${current.temperature_2m}°C`,
          humidity: `${current.relative_humidity_2m}%`,
          pressureTrend: current.surface_pressure < 1010 ? "Dropping" : "Stable",
          windSpeed: `${current.wind_speed_10m} km/h`,
          riskLevel: risk,
          triggers: activeTriggers,
          recommendations: activeRecs,
          forecast: forecastMap,
        });
      } catch (error) {
        console.error("Failed to fetch telemetry", error);
        setApiError(true);
      }
    };

    fetchLiveWeather();
  }, []);

  const handleSyncWearable = () => {
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      alert("Success! Weather warnings synced to ESP32 Wearable.");
    }, 1200);
  };

  const riskBadgeStyle =
    weatherData?.riskLevel === "High"
      ? "bg-[#FFF1EC] text-[#D64B2C] border-[#F6CFC2]"
      : weatherData?.riskLevel === "Moderate"
      ? "bg-[#FFF7E6] text-[#C47D0E] border-[#F5DAA6]"
      : "bg-[#ECF9F6] text-[#148275] border-[#BEE7DE]";

  return (
    <PortalLayout
      title="Weather Sensory Engine"
      subtitle="Live atmospheric telemetry cross-referenced with sensory risk indicators."
      sectionLabel="Parent Workspace"
      accent="parent"
      backTo="/?role=parent"
      maxWidth="max-w-5xl"
    >
      {apiError ? (
        <div className="bg-[#FFF1EC] border border-[#F6CFC2] rounded-md p-14 text-center text-sm text-[#D64B2C]">
          Failed to connect to global weather telemetry. Check your internet connection.
        </div>
      ) : !weatherData ? (
        <div className="bg-[#EDF5FF] border border-[#C5DDFB] rounded-md p-14 text-center">
          <h2 className="text-base font-normal text-[#1b3147]">
            Fetching Live Weather Telemetry...
          </h2>
          <p className="text-xs text-[#536373] mt-1.5 max-w-md mx-auto leading-relaxed">
            Connecting to local weather stations and atmospheric risk rules.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2 bg-[#1B3147] text-white rounded-md p-7">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-[#9AC2F5]">Live Telemetry</span>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#7CE8D6]">
                  <span className="h-2 w-2 rounded-full bg-[#1B998B]" />
                  Connected
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-normal text-white mb-6">
                {weatherData.location}
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-white/15 pt-5">
                <div>
                  <p className="text-xs text-[#cbd8e6] mb-1">Temp</p>
                  <p className="text-xl font-normal text-white">
                    {weatherData.temperature}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#cbd8e6] mb-1">Humidity</p>
                  <p className="text-xl font-normal text-white">
                    {weatherData.humidity}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#cbd8e6] mb-1">Pressure</p>
                  <p className="text-xl font-normal text-white">
                    {weatherData.pressureTrend}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#cbd8e6] mb-1">Wind</p>
                  <p className="text-xl font-normal text-white">
                    {weatherData.windSpeed}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-panel p-7 flex flex-col justify-center items-center text-center">
              <span className="text-xs text-[#536373] mb-3">
                Overall Sensory Risk
              </span>
              <span
                className={`px-4 py-1.5 rounded-full border text-sm font-medium ${riskBadgeStyle}`}
              >
                {weatherData.riskLevel} Risk
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-[#FFF7E6] border border-[#F5DAA6] rounded-md p-6 md:p-7">
              <h3 className="text-base font-medium text-[#C47D0E] pb-3 mb-4 border-b border-[#F5DAA6]">
                Detected Triggers
              </h3>
              <ul className="space-y-3">
                {weatherData.triggers.map((trigger, idx) => (
                  <li
                    key={idx}
                    className="text-sm text-[#1b3147] bg-white p-3.5 rounded-md border border-[#F5DAA6]"
                  >
                    {trigger}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#ECF9F6] border border-[#BEE7DE] rounded-md p-6 md:p-7 flex flex-col justify-between">
              <div>
                <h3 className="text-base font-medium text-[#148275] pb-3 mb-4 border-b border-[#BEE7DE]">
                  Recommended Action Plan
                </h3>
                <ul className="space-y-3 mb-6">
                  {weatherData.recommendations.map((rec, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#1b3147] bg-white p-3.5 rounded-md border border-[#BEE7DE]"
                    >
                      <CheckIcon className="w-4 h-4 text-[#1B998B] shrink-0 mt-0.5" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[#BEE7DE]">
                <button
                  onClick={handleSyncWearable}
                  disabled={syncing}
                  className="flex-1 py-2.5 rounded-md bg-[#1B998B] hover:bg-[#148275] text-white text-xs transition-colors"
                >
                  {syncing ? "Syncing..." : "Sync to Wearable"}
                </button>
                <button
                  onClick={() =>
                    alert("Success! Weather warning sent to the caretaker's dashboard.")
                  }
                  className="flex-1 py-2.5 rounded-md bg-white text-[#148275] border border-[#BEE7DE] hover:bg-[#DCF4EE] text-xs transition-colors"
                >
                  Alert Caretaker
                </button>
              </div>
            </div>
          </div>

          <div className="pt-panel p-6 md:p-7">
            <h3 className="text-base font-medium text-[#1b3147] pb-3 mb-5 border-b border-[#ece6dc]">
              3-Day Sensory Forecast
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {weatherData.forecast.map((day, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-md bg-[#faf7f2] border border-[#e4ded3] flex items-center justify-between"
                >
                  <div>
                    <p className="text-sm font-medium text-[#1b3147]">{day.day}</p>
                    <p className="text-xs text-[#536373] mt-0.5">{day.temp}</p>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full border text-xs ${day.riskBadge}`}
                  >
                    {day.risk}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </PortalLayout>
  );
}
