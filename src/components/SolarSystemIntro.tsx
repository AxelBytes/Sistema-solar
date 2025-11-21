import { Orbit, Sun, Moon, Sparkles } from 'lucide-react';

export default function SolarSystemIntro() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-gradient-to-br from-slate-800/80 to-purple-900/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 border-2 border-purple-500/30 shadow-2xl">
        <div className="flex items-center gap-4 mb-6">
          <Sparkles className="text-yellow-400" size={40} />
          <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-400">
            ¿Qué es el Sistema Solar?
          </h2>
        </div>

        <div className="space-y-6 text-lg text-blue-100 leading-relaxed">
          <p className="text-xl">
            El Sistema Solar es nuestro hogar cósmico, un lugar increíble en el universo donde vivimos.
            Está formado por el <span className="text-yellow-300 font-semibold">Sol</span>, que es nuestra estrella,
            y todo lo que gira a su alrededor.
          </p>

          <div className="grid md:grid-cols-2 gap-6 my-8">
            <div className="bg-slate-900/50 rounded-xl p-6 border border-yellow-500/30">
              <div className="flex items-center gap-3 mb-4">
                <Sun className="text-yellow-400" size={32} />
                <h3 className="text-2xl font-bold text-yellow-300">El Sol</h3>
              </div>
              <p className="text-blue-200">
                Es una estrella gigante que nos da luz y calor. ¡Es tan grande que cabrían más de un millón de Tierras dentro!
              </p>
            </div>

            <div className="bg-slate-900/50 rounded-xl p-6 border border-blue-500/30">
              <div className="flex items-center gap-3 mb-4">
                <Orbit className="text-blue-400" size={32} />
                <h3 className="text-2xl font-bold text-blue-300">Los Planetas</h3>
              </div>
              <p className="text-blue-200">
                Son 8 mundos que viajan alrededor del Sol. Cada uno es único y especial, con sus propias características.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 rounded-xl p-6 border border-purple-400/30">
            <h3 className="text-2xl font-bold text-purple-300 mb-4 flex items-center gap-3">
              <Moon className="text-purple-400" />
              Tipos de Planetas
            </h3>
            <div className="grid md:grid-cols-2 gap-4 text-blue-100">
              <div>
                <h4 className="font-bold text-orange-300 mb-2 text-xl">🪨 Planetas Rocosos (Interiores)</h4>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-400 mt-1">•</span>
                    <span>Mercurio - El más pequeño y rápido</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-400 mt-1">•</span>
                    <span>Venus - El más caliente</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-400 mt-1">•</span>
                    <span>Tierra - Nuestro hogar</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-400 mt-1">•</span>
                    <span>Marte - El planeta rojo</span>
                  </li>
                </ul>
                <p className="mt-3 text-sm bg-orange-900/30 p-3 rounded-lg">
                  Son pequeños, tienen superficie sólida y están más cerca del Sol.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-blue-300 mb-2 text-xl">💨 Planetas Gaseosos (Exteriores)</h4>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-400 mt-1">•</span>
                    <span>Júpiter - El gigante del Sistema Solar</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-400 mt-1">•</span>
                    <span>Saturno - El señor de los anillos</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-400 mt-1">•</span>
                    <span>Urano - El planeta acostado</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-400 mt-1">•</span>
                    <span>Neptuno - El gigante helado</span>
                  </li>
                </ul>
                <p className="mt-3 text-sm bg-blue-900/30 p-3 rounded-lg">
                  Son enormes, hechos principalmente de gas y están lejos del Sol.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-yellow-900/20 border-2 border-yellow-500/40 rounded-xl p-6">
            <h3 className="text-2xl font-bold text-yellow-300 mb-3">✨ Datos Curiosos</h3>
            <ul className="space-y-3 text-blue-100">
              <li className="flex gap-3">
                <span className="text-yellow-400 text-xl">🌍</span>
                <span>La Tierra es el único planeta donde sabemos que existe vida.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-yellow-400 text-xl">⏰</span>
                <span>Todos los planetas giran alrededor del Sol siguiendo órbitas (caminos) elípticas.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-yellow-400 text-xl">🌙</span>
                <span>Muchos planetas tienen lunas que giran a su alrededor, ¡Júpiter tiene más de 90!</span>
              </li>
              <li className="flex gap-3">
                <span className="text-yellow-400 text-xl">🎯</span>
                <span>El Sistema Solar se formó hace aproximadamente 4,600 millones de años.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
