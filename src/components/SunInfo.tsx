import { Sun, Flame, Zap, ThermometerSun } from 'lucide-react';

export default function SunInfo() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-gradient-to-br from-yellow-900/40 via-orange-900/40 to-red-900/40 backdrop-blur-sm rounded-3xl p-8 md:p-12 border-2 border-yellow-500/50 shadow-2xl">
        <div className="flex items-center gap-4 mb-8 justify-center">
          <Sun className="text-yellow-400 animate-pulse" size={60} />
          <h2 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-500">
            El Sol
          </h2>
          <Sun className="text-yellow-400 animate-pulse" size={60} />
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900/60 rounded-2xl p-6 border border-yellow-400/30">
            <p className="text-xl text-yellow-100 leading-relaxed">
              El Sol es una <span className="text-yellow-300 font-bold">estrella de tipo G</span> que se encuentra
              en el centro de nuestro Sistema Solar. Es la <span className="text-orange-300 font-bold">mayor fuente
              de energía</span> para todos los planetas y constituye el 99.86% de toda la masa del Sistema Solar.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-orange-900/50 to-red-900/50 rounded-xl p-6 border border-orange-500/40">
              <div className="flex items-center gap-3 mb-4">
                <ThermometerSun className="text-red-400" size={36} />
                <h3 className="text-2xl font-bold text-orange-300">Temperatura</h3>
              </div>
              <ul className="space-y-3 text-orange-100">
                <li className="flex gap-2">
                  <span className="text-yellow-400">🔥</span>
                  <span><strong>Núcleo:</strong> 15 millones de grados Celsius</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-yellow-400">🌡️</span>
                  <span><strong>Superficie:</strong> 5,500 grados Celsius</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-yellow-400">☄️</span>
                  <span><strong>Corona:</strong> 1-3 millones de grados Celsius</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-yellow-900/50 to-orange-900/50 rounded-xl p-6 border border-yellow-500/40">
              <div className="flex items-center gap-3 mb-4">
                <Flame className="text-yellow-400" size={36} />
                <h3 className="text-2xl font-bold text-yellow-300">Composición</h3>
              </div>
              <ul className="space-y-3 text-yellow-100">
                <li className="flex gap-2">
                  <span className="text-orange-400">⚛️</span>
                  <span><strong>Hidrógeno:</strong> 73%</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-orange-400">⚛️</span>
                  <span><strong>Helio:</strong> 25%</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-orange-400">⚛️</span>
                  <span><strong>Otros elementos:</strong> 2%</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-900/40 to-pink-900/40 rounded-xl p-6 border border-purple-400/30">
            <div className="flex items-center gap-3 mb-4">
              <Zap className="text-purple-400" size={36} />
              <h3 className="text-2xl font-bold text-purple-300">Características Principales</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-4 text-purple-100">
              <ul className="space-y-3">
                <li className="flex gap-2">
                  <span className="text-yellow-400">📏</span>
                  <span><strong>Diámetro:</strong> 1,392,000 km (109 veces la Tierra)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-yellow-400">⚖️</span>
                  <span><strong>Masa:</strong> 333,000 veces la masa de la Tierra</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-yellow-400">🎂</span>
                  <span><strong>Edad:</strong> Aproximadamente 4,600 millones de años</span>
                </li>
              </ul>
              <ul className="space-y-3">
                <li className="flex gap-2">
                  <span className="text-yellow-400">🔄</span>
                  <span><strong>Rotación:</strong> 25-35 días (no es sólido)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-yellow-400">💡</span>
                  <span><strong>Luminosidad:</strong> 3.8 × 10²⁶ vatios</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-yellow-400">📍</span>
                  <span><strong>Ubicación:</strong> Centro del Sistema Solar</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-900/40 to-cyan-900/40 rounded-xl p-6 border border-blue-400/30">
            <h3 className="text-2xl font-bold text-blue-300 mb-4">⚡ ¿Cómo produce energía el Sol?</h3>
            <p className="text-blue-100 text-lg leading-relaxed mb-4">
              En el núcleo del Sol ocurre un proceso llamado <strong className="text-cyan-300">fusión nuclear</strong>.
              Los átomos de hidrógeno se fusionan para formar helio, y en este proceso se libera una cantidad
              increíble de energía en forma de luz y calor.
            </p>
            <div className="bg-blue-950/50 rounded-lg p-4">
              <p className="text-blue-200">
                Esta energía tarda aproximadamente <strong>8 minutos</strong> en llegar desde el Sol hasta la Tierra,
                viajando a la velocidad de la luz (300,000 km por segundo).
              </p>
            </div>
          </div>

          <div className="bg-yellow-900/30 border-2 border-yellow-500/50 rounded-xl p-6">
            <h3 className="text-2xl font-bold text-yellow-300 mb-4">✨ Datos Curiosos del Sol</h3>
            <ul className="space-y-3 text-yellow-100">
              <li className="flex gap-3">
                <span className="text-orange-400 text-xl">🌟</span>
                <span>El Sol contiene el 99.86% de toda la masa del Sistema Solar.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-orange-400 text-xl">🎯</span>
                <span>Podrían caber más de 1 millón de Tierras dentro del Sol.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-orange-400 text-xl">💫</span>
                <span>El Sol pierde 4 millones de toneladas de masa por segundo, pero seguirá brillando por 5,000 millones de años más.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-orange-400 text-xl">🌊</span>
                <span>Las manchas solares son áreas más frías en la superficie del Sol (aunque aún muy calientes).</span>
              </li>
              <li className="flex gap-3">
                <span className="text-orange-400 text-xl">⚡</span>
                <span>El Sol produce suficiente energía cada segundo para satisfacer las necesidades energéticas de la Tierra durante 500,000 años.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
