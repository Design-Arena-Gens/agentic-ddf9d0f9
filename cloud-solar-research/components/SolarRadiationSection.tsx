'use client';

import { useState } from 'react';

export default function SolarRadiationSection() {
  const [selectedCloud, setSelectedCloud] = useState<'none' | 'thin' | 'thick'>('none');

  const radiationData = {
    none: {
      incoming: 1000,
      reflected: 60,
      absorbed: 200,
      transmitted: 740,
      description: 'Clear sky allows most solar radiation to reach the surface'
    },
    thin: {
      incoming: 1000,
      reflected: 300,
      absorbed: 100,
      transmitted: 600,
      description: 'Thin clouds reflect moderate amounts while still transmitting significant radiation'
    },
    thick: {
      incoming: 1000,
      reflected: 700,
      absorbed: 200,
      transmitted: 100,
      description: 'Thick clouds reflect most solar radiation back to space, greatly reducing surface heating'
    }
  };

  const data = radiationData[selectedCloud];

  return (
    <div className="space-y-8">
      {/* Introduction */}
      <section className="bg-white dark:bg-slate-800 rounded-xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-blue-900 dark:text-blue-300 mb-6">
          Cloud Effects on Solar Radiation
        </h2>
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
          Clouds significantly modify the amount of solar radiation reaching Earth's surface through
          reflection, absorption, and scattering. This interaction is one of the most important factors
          in Earth's energy budget and climate system.
        </p>
      </section>

      {/* Solar Radiation Basics */}
      <section className="bg-white dark:bg-slate-800 rounded-xl shadow-xl p-8">
        <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-300 mb-6">
          Solar Radiation Fundamentals
        </h3>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-yellow-50 dark:bg-slate-700 rounded-lg p-6 border-2 border-yellow-200 dark:border-yellow-700">
            <h4 className="text-lg font-semibold text-yellow-900 dark:text-yellow-300 mb-3">
              Solar Constant
            </h4>
            <div className="text-4xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">
              1,361 W/m²
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              Average solar energy flux at Earth's orbital distance (top of atmosphere)
            </p>
          </div>

          <div className="bg-orange-50 dark:bg-slate-700 rounded-lg p-6 border-2 border-orange-200 dark:border-orange-700">
            <h4 className="text-lg font-semibold text-orange-900 dark:text-orange-300 mb-3">
              Surface Average
            </h4>
            <div className="text-4xl font-bold text-orange-600 dark:text-orange-400 mb-2">
              ~340 W/m²
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              Average accounting for Earth's spherical shape, rotation, and atmosphere
            </p>
          </div>

          <div className="bg-red-50 dark:bg-slate-700 rounded-lg p-6 border-2 border-red-200 dark:border-red-700">
            <h4 className="text-lg font-semibold text-red-900 dark:text-red-300 mb-3">
              Spectrum Range
            </h4>
            <div className="text-4xl font-bold text-red-600 dark:text-red-400 mb-2">
              200-4000 nm
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              UV (7%), Visible (47%), Near-IR (46%) wavelengths
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-slate-700 dark:to-slate-600 rounded-lg p-6">
          <h4 className="text-lg font-semibold text-purple-900 dark:text-purple-300 mb-4">
            Spectral Distribution of Solar Radiation
          </h4>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between mb-1 text-sm">
                <span className="text-gray-700 dark:text-gray-300">Ultraviolet (UV) 200-400nm</span>
                <span className="font-semibold text-gray-900 dark:text-gray-100">~7%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-3">
                <div className="bg-purple-500 h-3 rounded-full" style={{ width: '7%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1 text-sm">
                <span className="text-gray-700 dark:text-gray-300">Visible Light 400-700nm</span>
                <span className="font-semibold text-gray-900 dark:text-gray-100">~47%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-3">
                <div className="bg-gradient-to-r from-violet-500 via-green-500 to-red-500 h-3 rounded-full" style={{ width: '47%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1 text-sm">
                <span className="text-gray-700 dark:text-gray-300">Near-Infrared (IR) 700-4000nm</span>
                <span className="font-semibold text-gray-900 dark:text-gray-100">~46%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-3">
                <div className="bg-red-700 h-3 rounded-full" style={{ width: '46%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Radiation Calculator */}
      <section className="bg-white dark:bg-slate-800 rounded-xl shadow-xl p-8">
        <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-300 mb-6">
          Interactive Radiation Calculator
        </h3>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            Select Cloud Condition:
          </label>
          <div className="grid grid-cols-3 gap-4">
            {[
              { value: 'none', label: 'Clear Sky', emoji: '☀️' },
              { value: 'thin', label: 'Thin Clouds', emoji: '⛅' },
              { value: 'thick', label: 'Thick Clouds', emoji: '☁️' }
            ].map((option) => (
              <button
                key={option.value}
                onClick={() => setSelectedCloud(option.value as any)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  selectedCloud === option.value
                    ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/30'
                    : 'border-gray-300 dark:border-gray-600 hover:border-blue-400'
                }`}
              >
                <div className="text-4xl mb-2">{option.emoji}</div>
                <div className="font-semibold text-gray-900 dark:text-gray-100">{option.label}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-sky-50 dark:from-slate-700 dark:to-slate-600 rounded-lg p-6 mb-6">
          <h4 className="text-lg font-semibold text-blue-900 dark:text-blue-300 mb-4">
            Radiation Budget (W/m²)
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{data.description}</p>

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-32 font-medium text-gray-700 dark:text-gray-300">Incoming:</div>
              <div className="flex-1 bg-gray-200 dark:bg-gray-600 rounded-full h-8 flex items-center">
                <div
                  className="bg-yellow-500 h-8 rounded-full flex items-center justify-end px-3 text-white font-semibold transition-all duration-500"
                  style={{ width: '100%' }}
                >
                  {data.incoming}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-32 font-medium text-gray-700 dark:text-gray-300">Reflected:</div>
              <div className="flex-1 bg-gray-200 dark:bg-gray-600 rounded-full h-8 flex items-center">
                <div
                  className="bg-gray-400 h-8 rounded-full flex items-center justify-end px-3 text-white font-semibold transition-all duration-500"
                  style={{ width: `${(data.reflected / data.incoming) * 100}%` }}
                >
                  {data.reflected}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-32 font-medium text-gray-700 dark:text-gray-300">Absorbed:</div>
              <div className="flex-1 bg-gray-200 dark:bg-gray-600 rounded-full h-8 flex items-center">
                <div
                  className="bg-orange-500 h-8 rounded-full flex items-center justify-end px-3 text-white font-semibold transition-all duration-500"
                  style={{ width: `${(data.absorbed / data.incoming) * 100}%` }}
                >
                  {data.absorbed}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-32 font-medium text-gray-700 dark:text-gray-300">Transmitted:</div>
              <div className="flex-1 bg-gray-200 dark:bg-gray-600 rounded-full h-8 flex items-center">
                <div
                  className="bg-green-500 h-8 rounded-full flex items-center justify-end px-3 text-white font-semibold transition-all duration-500"
                  style={{ width: `${(data.transmitted / data.incoming) * 100}%` }}
                >
                  {data.transmitted}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-gray-500 dark:text-gray-400">
                {Math.round((data.reflected / data.incoming) * 100)}%
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Reflected</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-orange-500">
                {Math.round((data.absorbed / data.incoming) * 100)}%
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Absorbed</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-500">
                {Math.round((data.transmitted / data.incoming) * 100)}%
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Transmitted</div>
            </div>
          </div>
        </div>
      </section>

      {/* Cloud Optical Properties */}
      <section className="bg-white dark:bg-slate-800 rounded-xl shadow-xl p-8">
        <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-300 mb-6">
          Cloud Optical Properties
        </h3>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-blue-50 dark:bg-slate-700 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-blue-900 dark:text-blue-300 mb-4">
              ☀️ Albedo (Reflectivity)
            </h4>
            <div className="space-y-4 text-gray-700 dark:text-gray-300">
              <div>
                <div className="flex justify-between mb-1">
                  <span>Thin Cirrus</span>
                  <span className="font-semibold">20-30%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                  <div className="bg-blue-400 h-2 rounded-full" style={{ width: '25%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span>Stratus/Stratocumulus</span>
                  <span className="font-semibold">50-70%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span>Cumulonimbus</span>
                  <span className="font-semibold">70-90%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '80%' }}></div>
                </div>
              </div>
              <p className="text-sm mt-4">
                Higher albedo means more solar radiation reflected back to space,
                resulting in cooling at the surface.
              </p>
            </div>
          </div>

          <div className="bg-red-50 dark:bg-slate-700 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-red-900 dark:text-red-300 mb-4">
              🌡️ Optical Thickness
            </h4>
            <div className="space-y-3 text-gray-700 dark:text-gray-300">
              <div className="border-l-4 border-red-400 pl-3">
                <div className="font-semibold">Optically Thin (τ &lt; 5)</div>
                <p className="text-sm">Cirrus clouds - mostly transparent, allow significant solar transmission</p>
              </div>
              <div className="border-l-4 border-red-500 pl-3">
                <div className="font-semibold">Moderate (τ = 5-20)</div>
                <p className="text-sm">Alto clouds - partial blocking of solar radiation</p>
              </div>
              <div className="border-l-4 border-red-600 pl-3">
                <div className="font-semibold">Optically Thick (τ &gt; 20)</div>
                <p className="text-sm">Stratocumulus, Cumulonimbus - block most solar radiation</p>
              </div>
              <p className="text-sm mt-4">
                Optical thickness (τ) determines how much radiation can penetrate the cloud.
                It depends on cloud water content and droplet size.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Physical Processes */}
      <section className="bg-white dark:bg-slate-800 rounded-xl shadow-xl p-8">
        <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-300 mb-6">
          Radiation Interaction Mechanisms
        </h3>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-slate-700 dark:to-slate-600 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
              🔄 Reflection
            </h4>
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
              Solar radiation bounces off cloud tops, returning to space without being absorbed.
              Dominated by Fresnel reflection at cloud boundaries.
            </p>
            <div className="text-xs text-gray-600 dark:text-gray-400 bg-white dark:bg-slate-800 p-2 rounded">
              <strong>Key factors:</strong> Cloud top altitude, droplet concentration, viewing angle
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-slate-700 dark:to-slate-600 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
              📡 Absorption
            </h4>
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
              Water droplets and ice crystals absorb radiation energy, converting it to heat.
              More significant in infrared than visible spectrum.
            </p>
            <div className="text-xs text-gray-600 dark:text-gray-400 bg-white dark:bg-slate-800 p-2 rounded">
              <strong>Key factors:</strong> Water content, cloud thickness, wavelength dependence
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-slate-700 dark:to-slate-600 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
              ↗️ Scattering
            </h4>
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
              Radiation changes direction when interacting with cloud particles. Mie scattering
              dominates for cloud droplets (similar size to wavelength).
            </p>
            <div className="text-xs text-gray-600 dark:text-gray-400 bg-white dark:bg-slate-800 p-2 rounded">
              <strong>Key factors:</strong> Particle size distribution, droplet number density
            </div>
          </div>
        </div>
      </section>

      {/* Climate Impact */}
      <section className="bg-white dark:bg-slate-800 rounded-xl shadow-xl p-8">
        <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-300 mb-6">
          Climate & Energy Balance Impact
        </h3>

        <div className="bg-gradient-to-r from-blue-50 via-green-50 to-red-50 dark:from-slate-700 dark:via-slate-600 dark:to-slate-700 rounded-lg p-6">
          <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Net Radiative Effect
          </h4>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <h5 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">Shortwave (Solar) Effect</h5>
              <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                Clouds reflect solar radiation back to space, <strong>cooling</strong> the Earth-atmosphere system.
              </p>
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                -50 W/m² (global average)
              </div>
            </div>
            <div>
              <h5 className="font-semibold text-red-700 dark:text-red-300 mb-2">Longwave (Thermal) Effect</h5>
              <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                Clouds trap outgoing infrared radiation, <strong>warming</strong> the Earth-atmosphere system.
              </p>
              <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                +30 W/m² (global average)
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border-2 border-green-300 dark:border-green-700">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-gray-900 dark:text-gray-100">Net Cloud Radiative Effect:</span>
              <span className="text-3xl font-bold text-green-600 dark:text-green-400">-20 W/m²</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              Overall, clouds have a net <strong>cooling effect</strong> on Earth's climate.
              However, this varies significantly by cloud type, location, and time of day.
            </p>
          </div>
        </div>

        <div className="mt-6 grid md:grid-cols-3 gap-4 text-sm">
          <div className="bg-blue-50 dark:bg-slate-700 p-4 rounded-lg">
            <div className="font-semibold text-blue-900 dark:text-blue-300 mb-2">Low Clouds</div>
            <p className="text-gray-700 dark:text-gray-300">
              Strong cooling effect - high albedo, low greenhouse trapping
            </p>
          </div>
          <div className="bg-purple-50 dark:bg-slate-700 p-4 rounded-lg">
            <div className="font-semibold text-purple-900 dark:text-purple-300 mb-2">Mid Clouds</div>
            <p className="text-gray-700 dark:text-gray-300">
              Balanced effect - moderate albedo and greenhouse trapping
            </p>
          </div>
          <div className="bg-red-50 dark:bg-slate-700 p-4 rounded-lg">
            <div className="font-semibold text-red-900 dark:text-red-300 mb-2">High Clouds</div>
            <p className="text-gray-700 dark:text-gray-300">
              Net warming effect - low albedo, strong greenhouse trapping
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
