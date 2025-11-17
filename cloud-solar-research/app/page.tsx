'use client';

import { useState } from 'react';
import CloudFormationSection from '@/components/CloudFormationSection';
import SolarRadiationSection from '@/components/SolarRadiationSection';
import InteractiveDemo from '@/components/InteractiveDemo';
import CloudTypesSection from '@/components/CloudTypesSection';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'overview' | 'formation' | 'radiation' | 'types' | 'interactive'>('overview');

  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-100 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold text-blue-900 dark:text-blue-300 mb-2">
            Cloud Formation & Solar Radiation
          </h1>
          <p className="text-gray-700 dark:text-gray-300">
            Understanding Earth's Atmospheric Energy Balance
          </p>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white dark:bg-slate-800 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex gap-2 overflow-x-auto py-4">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'formation', label: 'Cloud Formation' },
              { id: 'radiation', label: 'Solar Radiation' },
              { id: 'types', label: 'Cloud Types' },
              { id: 'interactive', label: 'Interactive Demo' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-6 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        {activeTab === 'overview' && <OverviewSection />}
        {activeTab === 'formation' && <CloudFormationSection />}
        {activeTab === 'radiation' && <SolarRadiationSection />}
        {activeTab === 'types' && <CloudTypesSection />}
        {activeTab === 'interactive' && <InteractiveDemo />}
      </div>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 mt-16 py-8">
        <div className="container mx-auto px-4 text-center text-gray-600 dark:text-gray-400">
          <p>Educational resource on atmospheric science and solar radiation</p>
          <p className="text-sm mt-2">Data based on atmospheric science research and NOAA standards</p>
        </div>
      </footer>
    </main>
  );
}

function OverviewSection() {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="bg-white dark:bg-slate-800 rounded-xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-blue-900 dark:text-blue-300 mb-6">
          Introduction to Cloud-Solar Radiation Interaction
        </h2>
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
          Clouds play a crucial role in Earth's energy balance by modulating the amount of solar radiation
          that reaches the surface. This interaction between clouds and solar radiation is fundamental to
          understanding climate, weather patterns, and Earth's temperature regulation.
        </p>
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <div className="bg-gradient-to-br from-blue-50 to-sky-100 dark:from-slate-700 dark:to-slate-600 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-blue-900 dark:text-blue-300 mb-3">
              ☁️ Cloud's Role
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              Clouds reflect, absorb, and scatter solar radiation, acting as both shields and insulators
              in Earth's atmosphere. They can cool the surface by reflecting sunlight or warm it by
              trapping infrared radiation.
            </p>
          </div>
          <div className="bg-gradient-to-br from-yellow-50 to-orange-100 dark:from-slate-700 dark:to-slate-600 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-orange-900 dark:text-orange-300 mb-3">
              ☀️ Solar Radiation
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              The Sun delivers approximately 1,361 watts per square meter to Earth's outer atmosphere
              (solar constant). Clouds modify how much of this energy reaches the surface, affecting
              temperature and climate.
            </p>
          </div>
        </div>
      </section>

      {/* Key Concepts */}
      <section className="bg-white dark:bg-slate-800 rounded-xl shadow-xl p-8">
        <h2 className="text-2xl font-bold text-blue-900 dark:text-blue-300 mb-6">
          Key Concepts
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="border-l-4 border-blue-500 pl-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Albedo Effect
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Clouds reflect 20-90% of incoming solar radiation back to space, depending on their
              thickness and composition. This cooling effect is called the cloud albedo effect.
            </p>
          </div>
          <div className="border-l-4 border-red-500 pl-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Greenhouse Effect
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Clouds absorb and re-emit infrared radiation from Earth's surface, trapping heat in
              the atmosphere. This warming effect counteracts the albedo cooling.
            </p>
          </div>
          <div className="border-l-4 border-green-500 pl-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Net Effect
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Globally, clouds have a net cooling effect of about -20 W/m², but this varies greatly
              by cloud type, altitude, and geographic location.
            </p>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="bg-white dark:bg-slate-800 rounded-xl shadow-xl p-8">
        <h2 className="text-2xl font-bold text-blue-900 dark:text-blue-300 mb-6">
          By the Numbers
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">67%</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Earth's surface covered by clouds at any time</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">1,361</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">W/m² solar constant at top of atmosphere</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-green-600 dark:text-green-400 mb-2">30%</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Of solar radiation reflected back to space</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-red-600 dark:text-red-400 mb-2">-20</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">W/m² net cooling effect of clouds globally</div>
          </div>
        </div>
      </section>
    </div>
  );
}
