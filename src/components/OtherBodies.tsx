import { Moon, Sparkles, Asterisk } from 'lucide-react';

export default function OtherBodies() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-gradient-to-br from-slate-800/80 to-blue-900/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 border-2 border-blue-500/30 shadow-2xl">
        <div className="flex items-center gap-4 mb-8 justify-center">
          <Sparkles className="text-cyan-400" size={48} />
          <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-400">
            Otros Cuerpos del Sistema Solar
          </h2>
        </div>

        <div className="space-y-6">
          <div className="bg-purple-900/40 rounded-2xl p-6 border border-purple-400/30">
            <div className="flex items-center gap-3 mb-4">
              <Moon className="text-purple-400" size={40} />
              <h3 className="text-3xl font-bold text-purple-300">Planetas Enanos</h3>
            </div>
            <p className="text-purple-100 text-lg mb-6 leading-relaxed">
              Los planetas enanos son cuerpos celestes que orbitan alrededor del Sol, tienen forma casi esférica,
              pero no han "limpiado" su órbita de otros objetos.
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-900/60 rounded-xl p-5 border border-purple-400/30">
                <h4 className="text-xl font-bold text-yellow-300 mb-3">🪐 Plutón</h4>
                <ul className="space-y-2 text-purple-100">
                  <li className="flex gap-2">
                    <span className="text-cyan-400">•</span>
                    <span>El planeta enano más famoso</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-cyan-400">•</span>
                    <span>Fue considerado el noveno planeta hasta 2006</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-cyan-400">•</span>
                    <span>Tiene 5 lunas, la más grande es Caronte</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-cyan-400">•</span>
                    <span>Temperatura: -230°C</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-cyan-400">•</span>
                    <span>Tiene un corazón helado en su superficie</span>
                  </li>
                </ul>
              </div>

              <div className="bg-slate-900/60 rounded-xl p-5 border border-purple-400/30">
                <h4 className="text-xl font-bold text-yellow-300 mb-3">🌑 Otros Planetas Enanos</h4>
                <ul className="space-y-2 text-purple-100">
                  <li className="flex gap-2">
                    <span className="text-cyan-400">🔸</span>
                    <span><strong>Eris:</strong> Casi del mismo tamaño que Plutón</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-cyan-400">🔸</span>
                    <span><strong>Ceres:</strong> Ubicado en el cinturón de asteroides</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-cyan-400">🔸</span>
                    <span><strong>Makemake:</strong> Tiene un satélite natural</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-cyan-400">🔸</span>
                    <span><strong>Haumea:</strong> Tiene forma ovalada y gira muy rápido</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-orange-900/40 rounded-2xl p-6 border border-orange-400/30">
            <div className="flex items-center gap-3 mb-4">
              <Asterisk className="text-orange-400" size={40} />
              <h3 className="text-3xl font-bold text-orange-300">Asteroides</h3>
            </div>
            <p className="text-orange-100 text-lg mb-4 leading-relaxed">
              Son rocas espaciales de diferentes tamaños que orbitan alrededor del Sol. La mayoría se encuentra
              en el <strong className="text-orange-300">Cinturón de Asteroides</strong> entre Marte y Júpiter.
            </p>

            <div className="bg-slate-900/60 rounded-xl p-5 border border-orange-400/30">
              <h4 className="text-xl font-bold text-yellow-300 mb-3">📍 Cinturón de Asteroides</h4>
              <ul className="space-y-2 text-orange-100">
                <li className="flex gap-2">
                  <span className="text-yellow-400">•</span>
                  <span>Contiene millones de asteroides de todos los tamaños</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-yellow-400">•</span>
                  <span>El más grande es Ceres (ahora clasificado como planeta enano)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-yellow-400">•</span>
                  <span>Están separados por grandes distancias (no chocan constantemente)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-yellow-400">•</span>
                  <span>Se formaron de material que no logró convertirse en planeta</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-yellow-400">•</span>
                  <span>Algunos asteroides tienen sus propias lunas</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-cyan-900/40 rounded-2xl p-6 border border-cyan-400/30">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="text-cyan-400" size={40} />
              <h3 className="text-3xl font-bold text-cyan-300">Cometas</h3>
            </div>
            <p className="text-cyan-100 text-lg mb-4 leading-relaxed">
              Son "bolas de nieve sucia" hechas de hielo, polvo y rocas. Cuando se acercan al Sol, el calor
              hace que el hielo se evapore y formen una hermosa cola brillante.
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-900/60 rounded-xl p-5 border border-cyan-400/30">
                <h4 className="text-xl font-bold text-yellow-300 mb-3">☄️ Características</h4>
                <ul className="space-y-2 text-cyan-100">
                  <li className="flex gap-2">
                    <span className="text-yellow-400">•</span>
                    <span>Tienen dos colas: una de polvo y otra de gas</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-yellow-400">•</span>
                    <span>Las colas siempre apuntan lejos del Sol</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-yellow-400">•</span>
                    <span>Pueden tener órbitas muy largas (años o siglos)</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-yellow-400">•</span>
                    <span>Provienen del Cinturón de Kuiper o la Nube de Oort</span>
                  </li>
                </ul>
              </div>

              <div className="bg-slate-900/60 rounded-xl p-5 border border-cyan-400/30">
                <h4 className="text-xl font-bold text-yellow-300 mb-3">🌟 Cometas Famosos</h4>
                <ul className="space-y-2 text-cyan-100">
                  <li className="flex gap-2">
                    <span className="text-yellow-400">🌠</span>
                    <span><strong>Halley:</strong> Visible cada 76 años</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-yellow-400">🌠</span>
                    <span><strong>Hale-Bopp:</strong> Uno de los más brillantes</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-yellow-400">🌠</span>
                    <span><strong>NEOWISE:</strong> Visible en 2020</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-blue-900/40 rounded-2xl p-6 border border-blue-400/30">
            <div className="flex items-center gap-3 mb-4">
              <Moon className="text-blue-400" size={40} />
              <h3 className="text-3xl font-bold text-blue-300">Satélites Naturales (Lunas)</h3>
            </div>
            <p className="text-blue-100 text-lg mb-4 leading-relaxed">
              Son cuerpos que orbitan alrededor de los planetas. Nuestro Sistema Solar tiene más de 200 lunas conocidas.
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-900/60 rounded-xl p-5 border border-blue-400/30">
                <h4 className="text-xl font-bold text-yellow-300 mb-3">🌙 Lunas Destacadas</h4>
                <ul className="space-y-2 text-blue-100">
                  <li className="flex gap-2">
                    <span className="text-cyan-400">•</span>
                    <span><strong>La Luna (Tierra):</strong> La que mejor conocemos</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-cyan-400">•</span>
                    <span><strong>Ganímedes (Júpiter):</strong> La luna más grande</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-cyan-400">•</span>
                    <span><strong>Europa (Júpiter):</strong> Tiene un océano bajo su hielo</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-cyan-400">•</span>
                    <span><strong>Titán (Saturno):</strong> Tiene atmósfera densa</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-cyan-400">•</span>
                    <span><strong>Ío (Júpiter):</strong> El cuerpo con más volcanes</span>
                  </li>
                </ul>
              </div>

              <div className="bg-slate-900/60 rounded-xl p-5 border border-blue-400/30">
                <h4 className="text-xl font-bold text-yellow-300 mb-3">🎯 Datos Curiosos</h4>
                <ul className="space-y-2 text-blue-100">
                  <li className="flex gap-2">
                    <span className="text-cyan-400">•</span>
                    <span>Júpiter tiene más de 90 lunas conocidas</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-cyan-400">•</span>
                    <span>Mercurio y Venus no tienen lunas</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-cyan-400">•</span>
                    <span>Algunas lunas son más grandes que planetas</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-cyan-400">•</span>
                    <span>Ganímedes es más grande que Mercurio</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-pink-900/40 to-purple-900/40 rounded-xl p-6 border border-pink-400/30">
            <h3 className="text-2xl font-bold text-pink-300 mb-4">✨ Otros Objetos Interesantes</h3>
            <div className="grid md:grid-cols-3 gap-4 text-pink-100">
              <div className="bg-slate-900/50 rounded-lg p-4">
                <h4 className="font-bold text-yellow-300 mb-2">☄️ Meteoroides</h4>
                <p className="text-sm">Fragmentos pequeños de roca o metal en el espacio.</p>
              </div>
              <div className="bg-slate-900/50 rounded-lg p-4">
                <h4 className="font-bold text-yellow-300 mb-2">🌠 Meteoros</h4>
                <p className="text-sm">Meteoroides que entran a la atmósfera y brillan ("estrellas fugaces").</p>
              </div>
              <div className="bg-slate-900/50 rounded-lg p-4">
                <h4 className="font-bold text-yellow-300 mb-2">💫 Meteoritos</h4>
                <p className="text-sm">Meteoros que llegan a la superficie de un planeta.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
