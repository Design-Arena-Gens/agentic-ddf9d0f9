'use client';

export default function CloudFormationSection() {
  return (
    <div className="space-y-8">
      <section className="bg-white dark:bg-slate-800 rounded-xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-blue-900 dark:text-blue-300 mb-6">
          How Clouds Form
        </h2>
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
          Cloud formation is a complex atmospheric process driven by water vapor, temperature changes,
          and air movement. Understanding this process is essential to comprehending how clouds affect
          solar radiation.
        </p>

        <div className="space-y-6">
          {/* Process Steps */}
          <div className="bg-gradient-to-r from-blue-50 to-sky-50 dark:from-slate-700 dark:to-slate-600 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-blue-900 dark:text-blue-300 mb-4">
              The Formation Process
            </h3>
            <ol className="space-y-4">
              <li className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  1
                </span>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100">Evaporation</h4>
                  <p className="text-gray-700 dark:text-gray-300">
                    Water from oceans, lakes, and land surfaces evaporates due to solar heating,
                    becoming water vapor in the atmosphere.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  2
                </span>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100">Rising Air</h4>
                  <p className="text-gray-700 dark:text-gray-300">
                    Warm air containing water vapor rises through convection, orographic lifting
                    (over mountains), or frontal systems where warm and cold air masses meet.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  3
                </span>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100">Cooling and Expansion</h4>
                  <p className="text-gray-700 dark:text-gray-300">
                    As air rises, it expands and cools at approximately 9.8°C per kilometer (dry adiabatic
                    lapse rate), or 6°C per kilometer when condensation occurs (moist adiabatic lapse rate).
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  4
                </span>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100">Condensation</h4>
                  <p className="text-gray-700 dark:text-gray-300">
                    When air reaches its dew point (100% relative humidity), water vapor condenses onto
                    condensation nuclei—tiny particles like dust, salt, or pollution—forming water droplets.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  5
                </span>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100">Cloud Development</h4>
                  <p className="text-gray-700 dark:text-gray-300">
                    Billions of tiny water droplets (or ice crystals at high altitudes) cluster together,
                    becoming visible as clouds. Each droplet is typically 10-20 micrometers in diameter.
                  </p>
                </div>
              </li>
            </ol>
          </div>

          {/* Key Factors */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-slate-700 border-2 border-blue-200 dark:border-blue-700 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-blue-900 dark:text-blue-300 mb-4">
                💧 Key Factors for Formation
              </h3>
              <ul className="space-y-3 text-gray-700 dark:text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">•</span>
                  <span><strong>Moisture:</strong> Sufficient water vapor in the atmosphere</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">•</span>
                  <span><strong>Cooling mechanism:</strong> Lifting, radiation, or advection</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">•</span>
                  <span><strong>Condensation nuclei:</strong> Aerosol particles (0.1-10 μm diameter)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">•</span>
                  <span><strong>Atmospheric stability:</strong> Temperature profile affecting air parcel movement</span>
                </li>
              </ul>
            </div>

            <div className="bg-white dark:bg-slate-700 border-2 border-green-200 dark:border-green-700 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-green-900 dark:text-green-300 mb-4">
                🌡️ Temperature & Altitude
              </h3>
              <div className="space-y-3 text-gray-700 dark:text-gray-300">
                <div className="flex justify-between items-center pb-2 border-b border-gray-200 dark:border-gray-600">
                  <span>Surface - 2 km</span>
                  <span className="font-semibold">Low clouds (liquid droplets)</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-gray-200 dark:border-gray-600">
                  <span>2 - 6 km</span>
                  <span className="font-semibold">Mid clouds (mixed phase)</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-gray-200 dark:border-gray-600">
                  <span>6 - 12+ km</span>
                  <span className="font-semibold">High clouds (ice crystals)</span>
                </div>
                <p className="text-sm mt-4">
                  Temperature decreases with altitude, affecting the physical state of cloud particles
                  and their optical properties for solar radiation.
                </p>
              </div>
            </div>
          </div>

          {/* Atmospheric Lifting Mechanisms */}
          <div className="bg-white dark:bg-slate-700 rounded-lg p-6 border-2 border-purple-200 dark:border-purple-700">
            <h3 className="text-xl font-semibold text-purple-900 dark:text-purple-300 mb-4">
              🌬️ Atmospheric Lifting Mechanisms
            </h3>
            <div className="grid md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-purple-50 dark:bg-slate-600 rounded-lg">
                <div className="text-3xl mb-2">⬆️</div>
                <h4 className="font-semibold mb-2 text-gray-900 dark:text-gray-100">Convective</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Solar heating warms surface, creating thermal updrafts
                </p>
              </div>
              <div className="text-center p-4 bg-purple-50 dark:bg-slate-600 rounded-lg">
                <div className="text-3xl mb-2">⛰️</div>
                <h4 className="font-semibold mb-2 text-gray-900 dark:text-gray-100">Orographic</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Air forced upward over mountains and terrain
                </p>
              </div>
              <div className="text-center p-4 bg-purple-50 dark:bg-slate-600 rounded-lg">
                <div className="text-3xl mb-2">🌀</div>
                <h4 className="font-semibold mb-2 text-gray-900 dark:text-gray-100">Frontal</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Warm air rising over cold air at weather fronts
                </p>
              </div>
              <div className="text-center p-4 bg-purple-50 dark:bg-slate-600 rounded-lg">
                <div className="text-3xl mb-2">➡️</div>
                <h4 className="font-semibold mb-2 text-gray-900 dark:text-gray-100">Convergence</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Air masses meeting and forced upward
                </p>
              </div>
            </div>
          </div>

          {/* Microphysics */}
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-slate-700 dark:to-slate-600 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-cyan-900 dark:text-cyan-300 mb-4">
              🔬 Cloud Microphysics
            </h3>
            <div className="grid md:grid-cols-2 gap-6 text-gray-700 dark:text-gray-300">
              <div>
                <h4 className="font-semibold mb-2 text-gray-900 dark:text-gray-100">Droplet Formation</h4>
                <ul className="space-y-2 text-sm">
                  <li>• Cloud droplets: 5-20 μm diameter</li>
                  <li>• Drizzle drops: 200-500 μm diameter</li>
                  <li>• Raindrops: 0.5-5 mm diameter</li>
                  <li>• Typical cloud contains 100-500 droplets/cm³</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-gray-900 dark:text-gray-100">Ice Crystal Formation</h4>
                <ul className="space-y-2 text-sm">
                  <li>• Forms at temperatures below -10°C</li>
                  <li>• Various shapes: plates, columns, dendrites</li>
                  <li>• Bergeron process: ice grows at expense of liquid</li>
                  <li>• Critical for precipitation in mid-latitudes</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
