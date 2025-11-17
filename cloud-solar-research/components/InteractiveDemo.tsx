'use client';

import { useState, useEffect } from 'react';

export default function InteractiveDemo() {
  const [cloudCoverage, setCloudCoverage] = useState(50);
  const [cloudThickness, setCloudThickness] = useState(50);
  const [sunAngle, setSunAngle] = useState(90);
  const [results, setResults] = useState({
    incoming: 1000,
    reflected: 0,
    absorbed: 0,
    transmitted: 0,
    surfaceTemp: 15
  });

  useEffect(() => {
    calculateRadiation();
  }, [cloudCoverage, cloudThickness, sunAngle]);

  const calculateRadiation = () => {
    // Solar constant adjusted for angle
    const solarConstant = 1000;
    const angleAdjustment = Math.sin((sunAngle * Math.PI) / 180);
    const incoming = solarConstant * angleAdjustment;

    // Calculate cloud albedo based on thickness
    const baseAlbedo = 0.05 + (cloudThickness / 100) * 0.85; // 5-90%
    const cloudAlbedo = baseAlbedo * (cloudCoverage / 100);

    // Calculate reflection, absorption, and transmission
    const reflected = incoming * cloudAlbedo;
    const absorbed = incoming * (cloudThickness / 200) * (cloudCoverage / 100);
    const transmitted = incoming - reflected - absorbed;

    // Estimate surface temperature (simplified model)
    const baseTemp = 15; // °C
    const solarHeating = (transmitted / 1000) * 20; // Max +20°C from solar
    const cloudBlanketing = (cloudCoverage / 100) * (cloudThickness / 100) * 5; // Max +5°C from greenhouse
    const surfaceTemp = baseTemp + solarHeating + cloudBlanketing - 10;

    setResults({
      incoming: Math.round(incoming),
      reflected: Math.round(reflected),
      absorbed: Math.round(absorbed),
      transmitted: Math.round(transmitted),
      surfaceTemp: Math.round(surfaceTemp * 10) / 10
    });
  };

  const getCloudDescription = () => {
    if (cloudCoverage < 25) return 'Clear skies';
    if (cloudCoverage < 50) return 'Partly cloudy';
    if (cloudCoverage < 75) return 'Mostly cloudy';
    return 'Overcast';
  };

  const getThicknessDescription = () => {
    if (cloudThickness < 25) return 'Thin cirrus-like';
    if (cloudThickness < 50) return 'Moderate alto clouds';
    if (cloudThickness < 75) return 'Thick stratocumulus';
    return 'Dense cumulonimbus';
  };

  return (
    <div className="space-y-8">
      <section className="bg-white dark:bg-slate-800 rounded-xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-blue-900 dark:text-blue-300 mb-6">
          Interactive Solar Radiation Simulator
        </h2>
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
          Adjust the parameters below to see how cloud properties affect solar radiation reaching
          Earth's surface. This interactive model demonstrates the complex relationship between
          cloud characteristics and energy balance.
        </p>
      </section>

      {/* Controls */}
      <section className="bg-white dark:bg-slate-800 rounded-xl shadow-xl p-8">
        <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-300 mb-6">
          Atmospheric Parameters
        </h3>

        <div className="space-y-8">
          {/* Cloud Coverage */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                ☁️ Cloud Coverage
              </label>
              <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {cloudCoverage}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={cloudCoverage}
              onChange={(e) => setCloudCoverage(Number(e.target.value))}
              className="w-full h-3 bg-gray-200 dark:bg-gray-600 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mt-1">
              <span>Clear (0%)</span>
              <span className="font-medium">{getCloudDescription()}</span>
              <span>Overcast (100%)</span>
            </div>
          </div>

          {/* Cloud Thickness */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                📊 Cloud Optical Thickness
              </label>
              <span className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {cloudThickness}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={cloudThickness}
              onChange={(e) => setCloudThickness(Number(e.target.value))}
              className="w-full h-3 bg-gray-200 dark:bg-gray-600 rounded-lg appearance-none cursor-pointer accent-purple-600"
            />
            <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mt-1">
              <span>Thin (τ &lt; 5)</span>
              <span className="font-medium">{getThicknessDescription()}</span>
              <span>Thick (τ &gt; 20)</span>
            </div>
          </div>

          {/* Sun Angle */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                ☀️ Solar Elevation Angle
              </label>
              <span className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                {sunAngle}°
              </span>
            </div>
            <input
              type="range"
              min="10"
              max="90"
              value={sunAngle}
              onChange={(e) => setSunAngle(Number(e.target.value))}
              className="w-full h-3 bg-gray-200 dark:bg-gray-600 rounded-lg appearance-none cursor-pointer accent-yellow-600"
            />
            <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mt-1">
              <span>Low sun (10°)</span>
              <span className="font-medium">
                {sunAngle < 30 ? 'Sunrise/Sunset' : sunAngle < 60 ? 'Morning/Evening' : 'Midday'}
              </span>
              <span>Overhead (90°)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Representation */}
      <section className="bg-white dark:bg-slate-800 rounded-xl shadow-xl p-8">
        <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-300 mb-6">
          Visual Simulation
        </h3>

        <div className="relative bg-gradient-to-b from-blue-400 via-blue-300 to-green-200 dark:from-blue-900 dark:via-blue-800 dark:to-green-900 rounded-lg h-80 overflow-hidden">
          {/* Sun */}
          <div
            className="absolute w-16 h-16 bg-yellow-400 rounded-full shadow-lg transition-all duration-300"
            style={{
              left: '50%',
              top: `${100 - sunAngle}%`,
              transform: 'translateX(-50%)',
              boxShadow: '0 0 40px rgba(255, 255, 0, 0.6)'
            }}
          >
            <div className="absolute inset-0 bg-yellow-300 rounded-full animate-pulse"></div>
          </div>

          {/* Sun rays */}
          <div
            className="absolute left-1/2 w-1 bg-yellow-400 transition-all duration-300"
            style={{
              top: `${100 - sunAngle + 8}%`,
              height: `${(cloudCoverage / 100) * 30}%`,
              transform: 'translateX(-50%)',
              opacity: 0.6
            }}
          ></div>

          {/* Clouds */}
          <div
            className="absolute w-full transition-all duration-300"
            style={{
              top: '25%',
              opacity: cloudCoverage / 100
            }}
          >
            <div
              className="bg-white dark:bg-gray-300 rounded-full mx-auto transition-all duration-300"
              style={{
                width: `${50 + cloudCoverage / 2}%`,
                height: `${30 + cloudThickness / 3}px`,
                opacity: 0.3 + (cloudThickness / 200)
              }}
            ></div>
            <div
              className="bg-white dark:bg-gray-300 rounded-full mx-auto -mt-4 transition-all duration-300"
              style={{
                width: `${40 + cloudCoverage / 2}%`,
                height: `${25 + cloudThickness / 4}px`,
                opacity: 0.4 + (cloudThickness / 200)
              }}
            ></div>
          </div>

          {/* Ground */}
          <div className="absolute bottom-0 w-full h-20 bg-green-600 dark:bg-green-800">
            <div className="text-center pt-4">
              <div className="text-white font-bold text-xl">
                Surface: {results.surfaceTemp}°C
              </div>
            </div>
          </div>

          {/* Radiation indicators */}
          <div className="absolute top-4 left-4 bg-white/90 dark:bg-slate-900/90 rounded-lg p-3 text-xs">
            <div className="font-semibold mb-1 text-gray-900 dark:text-gray-100">Radiation Flow</div>
            <div className="text-yellow-600">↓ Incoming: {results.incoming} W/m²</div>
            <div className="text-gray-600 dark:text-gray-400">↑ Reflected: {results.reflected} W/m²</div>
            <div className="text-green-600">↓ Surface: {results.transmitted} W/m²</div>
          </div>
        </div>
      </section>

      {/* Results Dashboard */}
      <section className="bg-white dark:bg-slate-800 rounded-xl shadow-xl p-8">
        <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-300 mb-6">
          Radiation Budget Analysis
        </h3>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 rounded-lg p-6 border-2 border-yellow-300 dark:border-yellow-700">
            <div className="text-sm font-semibold text-yellow-800 dark:text-yellow-300 mb-2">
              Incoming Solar
            </div>
            <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400 mb-1">
              {results.incoming}
            </div>
            <div className="text-xs text-gray-600 dark:text-gray-400">W/m² at surface level</div>
          </div>

          <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900/20 dark:to-gray-800/20 rounded-lg p-6 border-2 border-gray-300 dark:border-gray-700">
            <div className="text-sm font-semibold text-gray-800 dark:text-gray-300 mb-2">
              Reflected to Space
            </div>
            <div className="text-3xl font-bold text-gray-600 dark:text-gray-400 mb-1">
              {results.reflected}
            </div>
            <div className="text-xs text-gray-600 dark:text-gray-400">
              {Math.round((results.reflected / results.incoming) * 100)}% of incoming
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 rounded-lg p-6 border-2 border-orange-300 dark:border-orange-700">
            <div className="text-sm font-semibold text-orange-800 dark:text-orange-300 mb-2">
              Absorbed by Clouds
            </div>
            <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-1">
              {results.absorbed}
            </div>
            <div className="text-xs text-gray-600 dark:text-gray-400">
              {Math.round((results.absorbed / results.incoming) * 100)}% of incoming
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg p-6 border-2 border-green-300 dark:border-green-700">
            <div className="text-sm font-semibold text-green-800 dark:text-green-300 mb-2">
              Reaches Surface
            </div>
            <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-1">
              {results.transmitted}
            </div>
            <div className="text-xs text-gray-600 dark:text-gray-400">
              {Math.round((results.transmitted / results.incoming) * 100)}% of incoming
            </div>
          </div>
        </div>

        {/* Energy Flow Chart */}
        <div className="bg-gradient-to-r from-blue-50 to-sky-50 dark:from-slate-700 dark:to-slate-600 rounded-lg p-6">
          <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Energy Distribution
          </h4>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-700 dark:text-gray-300">Total Incoming</span>
                <span className="font-bold text-gray-900 dark:text-gray-100">{results.incoming} W/m²</span>
              </div>
              <div className="w-full h-8 bg-gray-200 dark:bg-gray-600 rounded-lg overflow-hidden flex">
                <div
                  className="bg-gray-500 flex items-center justify-center text-white text-xs font-semibold transition-all duration-300"
                  style={{ width: `${(results.reflected / results.incoming) * 100}%` }}
                >
                  {results.reflected > 50 && `${results.reflected}`}
                </div>
                <div
                  className="bg-orange-500 flex items-center justify-center text-white text-xs font-semibold transition-all duration-300"
                  style={{ width: `${(results.absorbed / results.incoming) * 100}%` }}
                >
                  {results.absorbed > 50 && `${results.absorbed}`}
                </div>
                <div
                  className="bg-green-500 flex items-center justify-center text-white text-xs font-semibold transition-all duration-300"
                  style={{ width: `${(results.transmitted / results.incoming) * 100}%` }}
                >
                  {results.transmitted > 50 && `${results.transmitted}`}
                </div>
              </div>
              <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mt-2">
                <span>← Reflected</span>
                <span>Absorbed</span>
                <span>Surface →</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Insights */}
      <section className="bg-white dark:bg-slate-800 rounded-xl shadow-xl p-8">
        <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-300 mb-6">
          Real-Time Insights
        </h3>

        <div className="space-y-4">
          {cloudCoverage > 70 && cloudThickness > 60 && (
            <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded">
              <div className="font-semibold text-blue-900 dark:text-blue-300 mb-1">
                Strong Cooling Effect
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                Dense cloud cover is reflecting {results.reflected} W/m² back to space. This significantly
                reduces surface heating and has a strong cooling effect.
              </p>
            </div>
          )}

          {cloudCoverage < 30 && sunAngle > 60 && (
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 p-4 rounded">
              <div className="font-semibold text-yellow-900 dark:text-yellow-300 mb-1">
                Maximum Solar Heating
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                Clear skies with high sun angle allow {results.transmitted} W/m² to reach the surface.
                This represents optimal conditions for solar heating.
              </p>
            </div>
          )}

          {cloudThickness < 30 && cloudCoverage > 40 && (
            <div className="bg-purple-50 dark:bg-purple-900/20 border-l-4 border-purple-500 p-4 rounded">
              <div className="font-semibold text-purple-900 dark:text-purple-300 mb-1">
                Thin Cloud Layer
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                Thin clouds like cirrus allow significant solar transmission while still trapping
                outgoing infrared radiation, potentially causing a net warming effect.
              </p>
            </div>
          )}

          {sunAngle < 30 && (
            <div className="bg-orange-50 dark:bg-orange-900/20 border-l-4 border-orange-500 p-4 rounded">
              <div className="font-semibold text-orange-900 dark:text-orange-300 mb-1">
                Low Sun Angle
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                The sun's low angle reduces incoming radiation to {results.incoming} W/m². This is
                typical during early morning, late evening, or winter months at high latitudes.
              </p>
            </div>
          )}

          <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-l-4 border-green-500 p-4 rounded">
            <div className="font-semibold text-green-900 dark:text-green-300 mb-1">
              Energy Balance Summary
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              Current conditions result in {results.transmitted} W/m² reaching the surface, with
              an estimated surface temperature of {results.surfaceTemp}°C. The cloud albedo effect
              is reflecting {Math.round((results.reflected / results.incoming) * 100)}% of incoming radiation.
            </p>
          </div>
        </div>
      </section>

      {/* Educational Notes */}
      <section className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-slate-800 dark:to-slate-700 rounded-xl shadow-xl p-8">
        <h3 className="text-2xl font-bold text-indigo-900 dark:text-indigo-300 mb-4">
          Understanding the Model
        </h3>
        <div className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
          <p>
            <strong>This is a simplified educational model.</strong> Real atmospheric radiative transfer
            is much more complex and involves:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Multiple scattering events between cloud droplets</li>
            <li>Wavelength-dependent absorption and scattering</li>
            <li>Three-dimensional cloud structure and gaps</li>
            <li>Atmospheric gases (water vapor, CO₂, ozone) absorption</li>
            <li>Surface albedo and reflection properties</li>
            <li>Aerosol interactions and indirect cloud effects</li>
            <li>Longwave (thermal infrared) radiation balance</li>
          </ul>
          <p className="mt-4">
            Real climate models use sophisticated radiative transfer equations and divide the atmosphere
            into multiple layers to accurately simulate these processes. However, this interactive demo
            captures the fundamental principles of cloud-radiation interactions.
          </p>
        </div>
      </section>
    </div>
  );
}
