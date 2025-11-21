import { useState } from 'react';
import { Sun, Orbit, Sparkles, Rocket, Moon, Stars } from 'lucide-react';
import Header from './components/Header';
import PlanetCard from './components/PlanetCard';
import SolarSystemIntro from './components/SolarSystemIntro';
import SunInfo from './components/SunInfo';
import OtherBodies from './components/OtherBodies';
import WelcomeBanner from './components/WelcomeBanner';
import { planets } from './data/planets';

function App() {
  const [selectedPlanet, setSelectedPlanet] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<'intro' | 'sun' | 'planets' | 'other'>('intro');

  return (
    <>
      <WelcomeBanner />
      <div className="min-h-screen bg-gradient-to-b from-indigo-950 via-purple-900 to-slate-900">
      <Header />

      <nav className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-sm border-b border-purple-500/30 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-wrap gap-3 justify-center">
            <button
              onClick={() => { setActiveSection('intro'); setSelectedPlanet(null); }}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold transition-all ${
                activeSection === 'intro'
                  ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 shadow-lg shadow-yellow-500/50'
                  : 'bg-slate-800 text-yellow-300 hover:bg-slate-700'
              }`}
            >
              <Sparkles size={18} />
              Introducción
            </button>
            <button
              onClick={() => { setActiveSection('sun'); setSelectedPlanet(null); }}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold transition-all ${
                activeSection === 'sun'
                  ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 shadow-lg shadow-yellow-500/50'
                  : 'bg-slate-800 text-yellow-300 hover:bg-slate-700'
              }`}
            >
              <Sun size={18} />
              El Sol
            </button>
            <button
              onClick={() => { setActiveSection('planets'); setSelectedPlanet(null); }}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold transition-all ${
                activeSection === 'planets'
                  ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 shadow-lg shadow-yellow-500/50'
                  : 'bg-slate-800 text-yellow-300 hover:bg-slate-700'
              }`}
            >
              <Orbit size={18} />
              Los Planetas
            </button>
            <button
              onClick={() => { setActiveSection('other'); setSelectedPlanet(null); }}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold transition-all ${
                activeSection === 'other'
                  ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 shadow-lg shadow-yellow-500/50'
                  : 'bg-slate-800 text-yellow-300 hover:bg-slate-700'
              }`}
            >
              <Stars size={18} />
              Otros Cuerpos
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeSection === 'intro' && <SolarSystemIntro />}
        {activeSection === 'sun' && <SunInfo />}
        {activeSection === 'other' && <OtherBodies />}

        {activeSection === 'planets' && (
          <div className="space-y-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-500 mb-4">
                Los 8 Planetas del Sistema Solar
              </h2>
              <p className="text-xl text-blue-200 max-w-3xl mx-auto">
                Haz clic en cada planeta para descubrir sus secretos
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {planets.map((planet) => (
                <PlanetCard
                  key={planet.id}
                  planet={planet}
                  isSelected={selectedPlanet === planet.id}
                  onClick={() => setSelectedPlanet(selectedPlanet === planet.id ? null : planet.id)}
                />
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className="mt-16 py-8 bg-slate-950/50 border-t border-purple-500/30">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Rocket className="text-yellow-400" size={24} />
            <p className="text-purple-300 text-lg font-semibold">
              ¡Sigue explorando el universo!
            </p>
          </div>
          <p className="text-blue-300 text-sm">
            Página educativa interactiva sobre el Sistema Solar
          </p>
        </div>
      </footer>
      </div>
    </>
  );
}

export default App;
