export interface Planet {
  id: string;
  name: string;
  color: string;
  gradient: string;
  size: string;
  distance: string;
  type: string;
  description: string;
  characteristics: string[];
  curiosities: string[];
  composition: string;
  atmosphere: string;
  temperature: string;
  dayLength: string;
  yearLength: string;
  moons: string;
}

export const planets: Planet[] = [
  {
    id: 'mercury',
    name: 'Mercurio',
    color: 'gray',
    gradient: 'from-gray-400 to-gray-600',
    size: '4,879 km',
    distance: '57.9 millones de km del Sol',
    type: 'Planeta Rocoso',
    description: 'Es el planeta más pequeño del Sistema Solar y el más cercano al Sol. No tiene atmósfera que lo proteja, por lo que sufre cambios extremos de temperatura.',
    characteristics: [
      'Es el planeta más rápido, completa su órbita en solo 88 días terrestres',
      'Un día en Mercurio dura 59 días terrestres',
      'Su superficie está cubierta de cráteres, similar a la Luna',
      'No tiene lunas ni anillos',
      'Es el segundo planeta más denso después de la Tierra'
    ],
    curiosities: [
      'Durante el día puede alcanzar 430°C y en la noche -180°C',
      'Tiene hielo en sus polos a pesar de estar tan cerca del Sol',
      'Es muy difícil de observar porque siempre está cerca del Sol',
      'Su nombre viene del mensajero de los dioses romanos',
      'Puedes ver Mercurio al amanecer o al atardecer cerca del horizonte'
    ],
    composition: 'Núcleo de hierro (70% de su masa), manto rocoso',
    atmosphere: 'Casi inexistente (exosfera muy delgada)',
    temperature: '-180°C a 430°C',
    dayLength: '59 días terrestres',
    yearLength: '88 días terrestres',
    moons: '0'
  },
  {
    id: 'venus',
    name: 'Venus',
    color: 'yellow',
    gradient: 'from-yellow-300 to-orange-400',
    size: '12,104 km',
    distance: '108.2 millones de km del Sol',
    type: 'Planeta Rocoso',
    description: 'Es el segundo planeta más cercano al Sol y el más caliente del Sistema Solar debido a su densa atmósfera de efecto invernadero. Es similar en tamaño a la Tierra.',
    characteristics: [
      'Es el planeta más brillante en el cielo nocturno',
      'Gira en sentido contrario a la mayoría de los planetas',
      'Un día en Venus es más largo que un año venusiano',
      'Su atmósfera es 90 veces más densa que la de la Tierra',
      'Llueve ácido sulfúrico en su atmósfera'
    ],
    curiosities: [
      'Es llamado "gemelo malvado de la Tierra" por su tamaño similar pero condiciones extremas',
      'La presión en su superficie es tan alta que aplastaría a un humano',
      'Las nubes de Venus viajan a 360 km/h',
      'No tiene lunas',
      'Es el único planeta que gira de este a oeste'
    ],
    composition: 'Núcleo de hierro, manto rocoso, corteza de basalto',
    atmosphere: '96% dióxido de carbono, 3% nitrógeno',
    temperature: '465°C (constante)',
    dayLength: '243 días terrestres',
    yearLength: '225 días terrestres',
    moons: '0'
  },
  {
    id: 'earth',
    name: 'Tierra',
    color: 'blue',
    gradient: 'from-blue-400 to-green-500',
    size: '12,742 km',
    distance: '149.6 millones de km del Sol',
    type: 'Planeta Rocoso',
    description: 'Nuestro hogar, el único planeta conocido que alberga vida. Tiene una atmósfera perfecta, agua líquida en abundancia y una temperatura ideal para los seres vivos.',
    characteristics: [
      '71% de su superficie está cubierta de agua',
      'Tiene un satélite natural: la Luna',
      'Su atmósfera protege de la radiación solar y meteoritos',
      'Posee un campo magnético que nos protege del viento solar',
      'Es el planeta más denso del Sistema Solar'
    ],
    curiosities: [
      'Es el único planeta no nombrado por un dios greco-romano',
      'La vida existe desde hace más de 3,500 millones de años',
      'El 97% del agua de la Tierra es salada',
      'Un año tiene 365.25 días (por eso hay años bisiestos)',
      'La Tierra se mueve a 107,000 km/h alrededor del Sol'
    ],
    composition: 'Núcleo de hierro-níquel, manto de silicatos, corteza rocosa',
    atmosphere: '78% nitrógeno, 21% oxígeno, 1% otros gases',
    temperature: '-89°C a 58°C',
    dayLength: '24 horas',
    yearLength: '365.25 días',
    moons: '1 (La Luna)'
  },
  {
    id: 'mars',
    name: 'Marte',
    color: 'red',
    gradient: 'from-red-500 to-orange-600',
    size: '6,779 km',
    distance: '227.9 millones de km del Sol',
    type: 'Planeta Rocoso',
    description: 'El "Planeta Rojo" debe su color al óxido de hierro en su superficie. Es el planeta más explorado después de la Tierra y donde buscamos señales de vida antigua.',
    characteristics: [
      'Tiene el volcán más grande del Sistema Solar (Monte Olimpo)',
      'Posee dos pequeñas lunas: Fobos y Deimos',
      'Tiene casquetes polares de hielo y dióxido de carbono',
      'Su atmósfera es muy delgada (1% de la terrestre)',
      'Hay evidencia de agua líquida en el pasado'
    ],
    curiosities: [
      'Un día en Marte dura 24 horas y 37 minutos',
      'El Monte Olimpo mide 25 km de altura (3 veces el Everest)',
      'Tiene el cañón más grande: Valles Marineris (4,000 km)',
      'Las puestas de sol son azules en Marte',
      'Hay tormentas de polvo que pueden cubrir todo el planeta'
    ],
    composition: 'Núcleo de hierro, manto de silicatos, corteza de basalto',
    atmosphere: '95% dióxido de carbono, 3% nitrógeno, 2% argón',
    temperature: '-140°C a 20°C',
    dayLength: '24 horas 37 minutos',
    yearLength: '687 días terrestres',
    moons: '2 (Fobos y Deimos)'
  },
  {
    id: 'jupiter',
    name: 'Júpiter',
    color: 'orange',
    gradient: 'from-orange-300 to-yellow-600',
    size: '139,820 km',
    distance: '778.5 millones de km del Sol',
    type: 'Planeta Gaseoso',
    description: 'El gigante del Sistema Solar, tan grande que podrían caber más de 1,000 Tierras en su interior. Está hecho principalmente de hidrógeno y helio, similar al Sol.',
    characteristics: [
      'Es el planeta más grande del Sistema Solar',
      'Tiene más de 90 lunas conocidas',
      'Su Gran Mancha Roja es una tormenta gigante',
      'Tiene un sistema de anillos débiles',
      'Protege a la Tierra atrayendo asteroides y cometas'
    ],
    curiosities: [
      'La Gran Mancha Roja es una tormenta más grande que la Tierra que lleva activa más de 300 años',
      'Un día en Júpiter dura solo 10 horas (gira muy rápido)',
      'Su luna Ganímedes es la más grande del Sistema Solar',
      'Júpiter tiene auroras 100 veces más brillantes que las terrestres',
      'Emite más calor del que recibe del Sol'
    ],
    composition: '90% hidrógeno, 10% helio, trazas de metano y amoníaco',
    atmosphere: 'Hidrógeno y helio con bandas de nubes coloridas',
    temperature: '-145°C (en las nubes superiores)',
    dayLength: '10 horas',
    yearLength: '12 años terrestres',
    moons: 'Más de 90 (Ganímedes, Europa, Ío, Calisto son las principales)'
  },
  {
    id: 'saturn',
    name: 'Saturno',
    color: 'yellow',
    gradient: 'from-yellow-200 to-amber-400',
    size: '116,460 km',
    distance: '1,434 millones de km del Sol',
    type: 'Planeta Gaseoso',
    description: 'El "Señor de los Anillos" es famoso por su espectacular sistema de anillos hechos de hielo y roca. Es el segundo planeta más grande del Sistema Solar.',
    characteristics: [
      'Tiene el sistema de anillos más espectacular',
      'Es el planeta menos denso (flotaría en agua)',
      'Posee más de 80 lunas conocidas',
      'Sus anillos están hechos de billones de partículas de hielo',
      'Tiene vientos de hasta 1,800 km/h'
    ],
    curiosities: [
      'Sus anillos tienen 280,000 km de diámetro pero solo 10 metros de grosor',
      'Cada anillo gira a diferente velocidad',
      'Su luna Titán tiene atmósfera densa y lagos de metano',
      'Tiene una tormenta hexagonal en su polo norte',
      'Podrían caber 760 Tierras dentro de Saturno'
    ],
    composition: '96% hidrógeno, 3% helio, 1% metano y amoníaco',
    atmosphere: 'Hidrógeno y helio, nubes de cristales de amoníaco',
    temperature: '-178°C',
    dayLength: '10 horas 42 minutos',
    yearLength: '29 años terrestres',
    moons: 'Más de 80 (Titán, Encélado, Mimas, Rea son las principales)'
  },
  {
    id: 'uranus',
    name: 'Urano',
    color: 'cyan',
    gradient: 'from-cyan-300 to-blue-400',
    size: '50,724 km',
    distance: '2,871 millones de km del Sol',
    type: 'Gigante Helado',
    description: 'El "Planeta Acostado" tiene una inclinación única que lo hace rodar de lado en su órbita. Es un gigante helado de color azul verdoso debido al metano en su atmósfera.',
    characteristics: [
      'Gira de lado (inclinado 98 grados)',
      'Tiene 13 anillos débiles',
      'Posee 27 lunas conocidas',
      'Es el planeta más frío del Sistema Solar',
      'Fue el primer planeta descubierto con telescopio (1781)'
    ],
    curiosities: [
      'Cada polo tiene 42 años de luz solar continua, luego 42 años de oscuridad',
      'Sus lunas tienen nombres de personajes de Shakespeare',
      'Gira en dirección retrógrada (como Venus)',
      'Su color azul es por el metano que absorbe la luz roja',
      'Un año en Urano dura 84 años terrestres'
    ],
    composition: 'Hielo de agua, metano y amoníaco con atmósfera de hidrógeno y helio',
    atmosphere: '83% hidrógeno, 15% helio, 2% metano',
    temperature: '-224°C',
    dayLength: '17 horas 14 minutos',
    yearLength: '84 años terrestres',
    moons: '27 (Titania, Oberón, Umbriel, Ariel, Miranda son las principales)'
  },
  {
    id: 'neptune',
    name: 'Neptuno',
    color: 'blue',
    gradient: 'from-blue-500 to-indigo-600',
    size: '49,244 km',
    distance: '4,495 millones de km del Sol',
    type: 'Gigante Helado',
    description: 'El planeta más lejano del Sol, es un gigante helado con los vientos más rápidos del Sistema Solar. Su hermoso color azul profundo es causado por el metano.',
    characteristics: [
      'Tiene los vientos más rápidos: hasta 2,100 km/h',
      'Posee 14 lunas conocidas',
      'Tiene un sistema de 5 anillos',
      'Es ligeramente más pequeño pero más masivo que Urano',
      'Fue descubierto mediante cálculos matemáticos (1846)'
    ],
    curiosities: [
      'Es el único planeta que no es visible a simple vista',
      'Su luna Tritón orbita en dirección contraria',
      'Tritón es el objeto más frío medido en el Sistema Solar (-235°C)',
      'Tiene una Gran Mancha Oscura (tormenta) similar a la de Júpiter',
      'Emite 2.6 veces más energía de la que recibe del Sol'
    ],
    composition: 'Hielo de agua, metano y amoníaco con atmósfera de hidrógeno y helio',
    atmosphere: '80% hidrógeno, 19% helio, 1% metano',
    temperature: '-214°C',
    dayLength: '16 horas 6 minutos',
    yearLength: '165 años terrestres',
    moons: '14 (Tritón es la principal)'
  }
];
