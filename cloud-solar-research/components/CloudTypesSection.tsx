'use client';

export default function CloudTypesSection() {
  const cloudTypes = [
    {
      name: 'Cirrus',
      altitude: '5,000 - 13,000 m',
      appearance: 'Thin, wispy, feather-like',
      composition: 'Ice crystals',
      albedo: '20-30%',
      solarEffect: 'Minimal reflection, allows most sunlight through. Net warming effect due to greenhouse trapping.',
      color: 'from-blue-100 to-blue-200 dark:from-slate-700 dark:to-slate-600',
      emoji: '🌤️'
    },
    {
      name: 'Cirrostratus',
      altitude: '5,000 - 13,000 m',
      appearance: 'Thin sheet covering sky, halo effect',
      composition: 'Ice crystals',
      albedo: '30-40%',
      solarEffect: 'Moderate reflection, diffuses sunlight. Slight cooling during day.',
      color: 'from-sky-100 to-sky-200 dark:from-slate-700 dark:to-slate-600',
      emoji: '🌥️'
    },
    {
      name: 'Cirrocumulus',
      altitude: '5,000 - 13,000 m',
      appearance: 'Small white patches, "mackerel sky"',
      composition: 'Ice crystals and supercooled water',
      albedo: '35-45%',
      solarEffect: 'Moderate reflection of solar radiation with patchy coverage.',
      color: 'from-cyan-100 to-cyan-200 dark:from-slate-700 dark:to-slate-600',
      emoji: '☁️'
    },
    {
      name: 'Altostratus',
      altitude: '2,000 - 6,000 m',
      appearance: 'Gray or blue-gray sheet',
      composition: 'Water droplets and ice crystals',
      albedo: '40-60%',
      solarEffect: 'Significant reflection, dims sunlight. Moderate cooling effect.',
      color: 'from-gray-200 to-gray-300 dark:from-slate-700 dark:to-slate-600',
      emoji: '🌫️'
    },
    {
      name: 'Altocumulus',
      altitude: '2,000 - 6,000 m',
      appearance: 'Gray/white patches or layers',
      composition: 'Water droplets',
      albedo: '40-65%',
      solarEffect: 'Moderate to high reflection. Net cooling during daytime.',
      color: 'from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-600',
      emoji: '☁️'
    },
    {
      name: 'Stratus',
      altitude: '0 - 2,000 m',
      appearance: 'Uniform gray layer, fog-like',
      composition: 'Water droplets',
      albedo: '50-75%',
      solarEffect: 'High reflection, blocks significant sunlight. Strong cooling effect.',
      color: 'from-gray-300 to-gray-400 dark:from-slate-700 dark:to-slate-600',
      emoji: '🌁'
    },
    {
      name: 'Stratocumulus',
      altitude: '0 - 2,000 m',
      appearance: 'Low lumpy patches or rolls',
      composition: 'Water droplets',
      albedo: '60-75%',
      solarEffect: 'Very high reflection, major contributor to Earth\'s albedo. Strong cooling.',
      color: 'from-gray-400 to-gray-500 dark:from-slate-700 dark:to-slate-600',
      emoji: '☁️'
    },
    {
      name: 'Cumulus',
      altitude: '600 - 2,000 m',
      appearance: 'Puffy, cotton-like, fair weather',
      composition: 'Water droplets',
      albedo: '45-70%',
      solarEffect: 'Moderate reflection with gaps allowing direct sunlight. Variable cooling.',
      color: 'from-white to-gray-200 dark:from-slate-700 dark:to-slate-600',
      emoji: '🌤️'
    },
    {
      name: 'Cumulonimbus',
      altitude: '600 - 13,000+ m',
      appearance: 'Massive towering, anvil-shaped top',
      composition: 'Water droplets and ice',
      albedo: '70-90%',
      solarEffect: 'Extremely high reflection, blocks most solar radiation. Strong local cooling.',
      color: 'from-gray-600 to-gray-800 dark:from-slate-700 dark:to-slate-600',
      emoji: '⛈️'
    },
    {
      name: 'Nimbostratus',
      altitude: '600 - 3,000 m',
      appearance: 'Dark, thick, rain-producing layer',
      composition: 'Water droplets and ice',
      albedo: '55-80%',
      solarEffect: 'High reflection and absorption, significantly reduces surface solar radiation.',
      color: 'from-gray-500 to-gray-700 dark:from-slate-700 dark:to-slate-600',
      emoji: '🌧️'
    }
  ];

  return (
    <div className="space-y-8">
      <section className="bg-white dark:bg-slate-800 rounded-xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-blue-900 dark:text-blue-300 mb-6">
          Cloud Classification & Solar Effects
        </h2>
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
          Clouds are classified by altitude and appearance. Each type has unique optical properties
          that determine how they interact with solar radiation. The World Meteorological Organization
          recognizes 10 basic cloud types (genera), organized into three altitude levels.
        </p>

        {/* Altitude Diagram */}
        <div className="bg-gradient-to-b from-blue-200 via-blue-100 to-green-100 dark:from-slate-600 dark:via-slate-700 dark:to-slate-800 rounded-lg p-6 mb-8">
          <h3 className="text-xl font-semibold text-center mb-6 text-gray-900 dark:text-gray-100">
            Cloud Altitude Distribution
          </h3>
          <div className="space-y-1">
            <div className="bg-white/60 dark:bg-slate-900/40 rounded p-3 border-l-4 border-blue-400">
              <div className="font-semibold text-gray-900 dark:text-gray-100">High Clouds (5-13 km)</div>
              <div className="text-sm text-gray-700 dark:text-gray-300">Cirrus, Cirrostratus, Cirrocumulus</div>
            </div>
            <div className="bg-white/60 dark:bg-slate-900/40 rounded p-3 border-l-4 border-blue-500">
              <div className="font-semibold text-gray-900 dark:text-gray-100">Middle Clouds (2-6 km)</div>
              <div className="text-sm text-gray-700 dark:text-gray-300">Altostratus, Altocumulus</div>
            </div>
            <div className="bg-white/60 dark:bg-slate-900/40 rounded p-3 border-l-4 border-blue-600">
              <div className="font-semibold text-gray-900 dark:text-gray-100">Low Clouds (0-2 km)</div>
              <div className="text-sm text-gray-700 dark:text-gray-300">Stratus, Stratocumulus, Cumulus</div>
            </div>
            <div className="bg-white/60 dark:bg-slate-900/40 rounded p-3 border-l-4 border-purple-600">
              <div className="font-semibold text-gray-900 dark:text-gray-100">Vertical Development (0.6-13+ km)</div>
              <div className="text-sm text-gray-700 dark:text-gray-300">Cumulonimbus, Nimbostratus</div>
            </div>
          </div>
        </div>
      </section>

      {/* Cloud Type Cards */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-blue-900 dark:text-blue-300">
          Detailed Cloud Types
        </h2>

        {cloudTypes.map((cloud, index) => (
          <div
            key={index}
            className="bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-slate-700"
          >
            <div className={`bg-gradient-to-r ${cloud.color} p-6`}>
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-4xl">{cloud.emoji}</span>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                      {cloud.name}
                    </h3>
                  </div>
                  <div className="text-gray-700 dark:text-gray-300 font-medium">
                    Altitude: {cloud.altitude}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                    {cloud.albedo}
                  </div>
                  <div className="text-sm text-gray-700 dark:text-gray-300">Albedo</div>
                </div>
              </div>
            </div>

            <div className="p-6 grid md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Appearance</h4>
                <p className="text-sm text-gray-700 dark:text-gray-300">{cloud.appearance}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Composition</h4>
                <p className="text-sm text-gray-700 dark:text-gray-300">{cloud.composition}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Solar Radiation Effect</h4>
                <p className="text-sm text-gray-700 dark:text-gray-300">{cloud.solarEffect}</p>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Summary Comparison */}
      <section className="bg-white dark:bg-slate-800 rounded-xl shadow-xl p-8">
        <h2 className="text-2xl font-bold text-blue-900 dark:text-blue-300 mb-6">
          Comparative Analysis
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Cooling Effect (Highest Albedo)
            </h3>
            <ol className="space-y-2">
              <li className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                <span className="font-bold text-blue-600 dark:text-blue-400">1.</span>
                <span>Cumulonimbus (70-90%)</span>
              </li>
              <li className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                <span className="font-bold text-blue-600 dark:text-blue-400">2.</span>
                <span>Nimbostratus (55-80%)</span>
              </li>
              <li className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                <span className="font-bold text-blue-600 dark:text-blue-400">3.</span>
                <span>Stratocumulus (60-75%)</span>
              </li>
              <li className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                <span className="font-bold text-blue-600 dark:text-blue-400">4.</span>
                <span>Stratus (50-75%)</span>
              </li>
            </ol>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Warming Effect (Lowest Albedo)
            </h3>
            <ol className="space-y-2">
              <li className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                <span className="font-bold text-red-600 dark:text-red-400">1.</span>
                <span>Cirrus (20-30%)</span>
              </li>
              <li className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                <span className="font-bold text-red-600 dark:text-red-400">2.</span>
                <span>Cirrostratus (30-40%)</span>
              </li>
              <li className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                <span className="font-bold text-red-600 dark:text-red-400">3.</span>
                <span>Cirrocumulus (35-45%)</span>
              </li>
              <li className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                <span className="font-bold text-red-600 dark:text-red-400">4.</span>
                <span>Altostratus (40-60%)</span>
              </li>
            </ol>
          </div>
        </div>

        <div className="mt-8 bg-gradient-to-r from-blue-50 to-green-50 dark:from-slate-700 dark:to-slate-600 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
            Key Insights
          </h3>
          <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
            <li className="flex gap-2">
              <span className="text-green-600 font-bold">•</span>
              <span><strong>Low, thick clouds</strong> (stratocumulus, stratus) have the strongest cooling effect due to high albedo and low altitude.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-red-600 font-bold">•</span>
              <span><strong>High, thin clouds</strong> (cirrus) have a net warming effect—they allow solar radiation through but trap outgoing infrared radiation.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-blue-600 font-bold">•</span>
              <span><strong>Cloud altitude matters:</strong> Higher clouds are colder and emit less infrared radiation upward, enhancing greenhouse warming.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-purple-600 font-bold">•</span>
              <span><strong>Optical thickness</strong> determines the balance between reflection and transmission of solar radiation.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-orange-600 font-bold">•</span>
              <span><strong>Global coverage:</strong> Stratocumulus clouds cover ~20% of oceans and have enormous impact on Earth's energy budget.</span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
