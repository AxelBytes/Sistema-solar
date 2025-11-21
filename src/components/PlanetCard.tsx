import { ChevronDown, ChevronUp } from 'lucide-react';
import { Planet } from '../data/planets';

interface PlanetCardProps {
  planet: Planet;
  isSelected: boolean;
  onClick: () => void;
}

export default function PlanetCard({ planet, isSelected, onClick }: PlanetCardProps) {
  return (
    <div className="group">
      <button
        onClick={onClick}
        className={`w-full bg-gradient-to-br ${
          isSelected
            ? 'from-slate-800 to-purple-900 ring-4 ring-yellow-400'
            : 'from-slate-800/80 to-slate-900/80 hover:from-slate-700 hover:to-purple-900/70'
        } rounded-2xl p-6 transition-all duration-300 shadow-xl border-2 ${
          isSelected ? 'border-yellow-400' : 'border-purple-500/30'
        }`}
      >
        <div className="flex items-center justify-between mb-4">
          <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${planet.gradient} shadow-lg shadow-${planet.color}-500/50`}></div>
          {isSelected ? (
            <ChevronUp className="text-yellow-400" size={28} />
          ) : (
            <ChevronDown className="text-purple-400" size={28} />
          )}
        </div>

        <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-400 mb-2">
          {planet.name}
        </h3>

        <div className="text-left space-y-2 text-blue-200">
          <p className="text-sm">
            <span className="font-semibold text-purple-300">Tipo:</span> {planet.type}
          </p>
          <p className="text-sm">
            <span className="font-semibold text-purple-300">Tamaño:</span> {planet.size}
          </p>
          <p className="text-sm">
            <span className="font-semibold text-purple-300">Distancia:</span> {planet.distance}
          </p>
        </div>
      </button>

      {isSelected && (
        <div className="mt-4 bg-gradient-to-br from-slate-800/90 to-purple-900/90 rounded-2xl p-6 border-2 border-yellow-400/50 shadow-2xl animate-fade-in">
          <p className="text-blue-100 text-lg mb-6 leading-relaxed">
            {planet.description}
          </p>

          <div className="space-y-6">
            <div className="bg-slate-900/60 rounded-xl p-4 border border-purple-400/30">
              <h4 className="text-xl font-bold text-yellow-300 mb-3 flex items-center gap-2">
                📊 Datos Técnicos
              </h4>
              <div className="grid grid-cols-1 gap-2 text-blue-100 text-sm">
                <p><span className="font-semibold text-purple-300">Composición:</span> {planet.composition}</p>
                <p><span className="font-semibold text-purple-300">Atmósfera:</span> {planet.atmosphere}</p>
                <p><span className="font-semibold text-purple-300">Temperatura:</span> {planet.temperature}</p>
                <p><span className="font-semibold text-purple-300">Duración del día:</span> {planet.dayLength}</p>
                <p><span className="font-semibold text-purple-300">Duración del año:</span> {planet.yearLength}</p>
                <p><span className="font-semibold text-purple-300">Lunas:</span> {planet.moons}</p>
              </div>
            </div>

            <div className="bg-slate-900/60 rounded-xl p-4 border border-blue-400/30">
              <h4 className="text-xl font-bold text-blue-300 mb-3 flex items-center gap-2">
                🔍 Características Principales
              </h4>
              <ul className="space-y-2 text-blue-100">
                {planet.characteristics.map((char, index) => (
                  <li key={index} className="flex gap-2 text-sm">
                    <span className="text-yellow-400 mt-0.5">•</span>
                    <span>{char}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gradient-to-r from-orange-900/40 to-pink-900/40 rounded-xl p-4 border border-orange-400/30">
              <h4 className="text-xl font-bold text-orange-300 mb-3 flex items-center gap-2">
                ✨ Curiosidades
              </h4>
              <ul className="space-y-2 text-orange-100">
                {planet.curiosities.map((curiosity, index) => (
                  <li key={index} className="flex gap-2 text-sm">
                    <span className="text-yellow-400 mt-0.5">🌟</span>
                    <span>{curiosity}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
