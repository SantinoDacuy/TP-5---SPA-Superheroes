/**
 * Script de Seed para la base de datos de Superhéroes
 * Ejecutar: node seed.js
 * Inserta 40 superhéroes (20 Marvel, 20 DC)
 */

const mongoose = require('mongoose');
const Superhero = require('./models/Superhero');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://root:password123@localhost:27017/superheroes?authSource=admin';
const superheroesMarvel = [
  {
    nombre: 'Spider-Man',
    nombreReal: 'Peter Parker',
    anioAparicion: 1962,
    casa: 'Marvel',
    biografia: 'Joven periodista que ganó poderes de araña tras ser mordido por una araña radiactiva modificada. Utiliza su inteligencia y agilidad para proteger Nueva York.',
    equipamiento: ['Red de araña', 'Lanzador de redes', 'Traje tecnológico'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/620-spider-man.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/620-spider-man.jpg',
    ],
  },
  {
    nombre: 'Iron Man',
    nombreReal: 'Tony Stark',
    anioAparicion: 1962,
    casa: 'Marvel',
    biografia: 'Genio multimillonario que diseñó un traje blindado con tecnología avanzada. Usa su inteligencia y recursos para proteger el mundo.',
    equipamiento: ['Armadura Mark L', 'Propulsores repulsor', 'Sistema de IA JARVIS'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/346-iron-man.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/346-iron-man.jpg',
    ],
  },
  {
    nombre: 'Capitán América',
    nombreReal: 'Steve Rogers',
    anioAparicion: 1941,
    casa: 'Marvel',
    biografia: 'Soldado transformado en supersoldado mediante suero experimental. Representa la justicia y el patriotismo, liderando a los Vengadores.',
    equipamiento: ['Escudo indestructible', 'Uniforme militar', 'Escudo vibranio'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/149-captain-america.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/149-captain-america.jpg',
    ],
  },
  {
    nombre: 'Thor',
    nombreReal: 'Thor Odinson',
    anioAparicion: 1962,
    casa: 'Marvel',
    biografia: 'Dios nórdico del trueno. Desterrado de Asgard a la Tierra, desarrolló admiración por la humanidad y se convirtió en protector de la raza humana.',
    equipamiento: ['Mjolnir', 'Armadura de oro', 'Capa encantada'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/659-thor.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/659-thor.jpg',
    ],
  },
  {
    nombre: 'Hulk',
    nombreReal: 'Bruce Banner',
    anioAparicion: 1962,
    casa: 'Marvel',
    biografia: 'Científico que tras exposición a radiación gamma desarrolló la capacidad de transformarse en un monstruo verde de increíble fuerza.',
    equipamiento: ['Pantalones resistentes', 'Equipo científico', 'Dispositivo tranquilizador'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/332-hulk.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/332-hulk.jpg',
    ],
  },
  {
    nombre: 'Black Widow',
    nombreReal: 'Natasha Romanoff',
    anioAparicion: 1964,
    casa: 'Marvel',
    biografia: 'Espía entrenada desde la infancia con habilidades de combate excepcionales. Miembro clave de los Vengadores con experiencia en misiones encubiertas.',
    equipamiento: ['Bolsas de electrochoque', 'Guardias de muñeca', 'Pistolas especiales'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/107-black-widow.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/107-black-widow.jpg',
    ],
  },
  {
    nombre: 'Doctor Strange',
    nombreReal: 'Stephen Strange',
    anioAparicion: 1963,
    casa: 'Marvel',
    biografia: 'Neurocirujano que tras accidente aprendió artes mágicas. Protector de la Tierra contra amenazas dimensionales y místicas.',
    equipamiento: ['Capa de Levitación', 'Ojo de Agamotto', 'Hechizos mágicos'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/226-doctor-strange.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/226-doctor-strange.jpg',
    ],
  },
  {
    nombre: 'Black Panther',
    nombreReal: 'T\'Challa',
    anioAparicion: 1966,
    casa: 'Marvel',
    biografia: 'Rey de Wakanda que tras obtener poderes místicos del corazón de pantera, se convirtió en el protector de su nación y aliado de Vengadores.',
    equipamiento: ['Traje de vibranio', 'Garras de vibranio', 'Tecnología de Wakanda'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/106-black-panther.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/106-black-panther.jpg',
    ],
  },
  {
    nombre: 'Capitana Marvel',
    nombreReal: 'Carol Danvers',
    anioAparicion: 1968,
    casa: 'Marvel',
    biografia: 'Oficial de la Fuerza Aérea que ganó poderes tras fusión con tecnología alienígena. Posee fuerza sobrehumana y capacidad de vuelo.',
    equipamiento: ['Uniforme energético', 'Casco de combate', 'Propulsores de energía'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/156-captain-marvel.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/156-captain-marvel.jpg',
    ],
  },
  {
    nombre: 'Visión',
    nombreReal: 'Sintético creado',
    anioAparicion: 1968,
    casa: 'Marvel',
    biografia: 'Inteligencia artificial creada por Ultron pero que eligió el bando del bien. Posee cuerpo sint éticamente creado y gema de poder infinito.',
    equipamiento: ['Cuerpo sintético', 'Gema del Infinito', 'Rayos de energía'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/697-vision.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/697-vision.jpg',
    ],
  },
  {
    nombre: 'Viuda Negra',
    nombreReal: 'Yelena Belova',
    anioAparicion: 1997,
    casa: 'Marvel',
    biografia: 'Clona entrenada de Natasha Romanoff con habilidades de combate y espionaje. Trabajó para varias organizaciones antes de unirse a los héroes.',
    equipamiento: ['Bolsas explosivas', 'Uniforme de combate', 'Armas de precisión'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/107-black-widow.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/107-black-widow.jpg',
    ],
  },
  {
    nombre: 'Hawkeye',
    nombreReal: 'Clint Barton',
    anioAparicion: 1964,
    casa: 'Marvel',
    biografia: 'Experto arquero con puntería sobrenatural. A pesar de no tener poderes, su destreza y arsenal lo convierten en miembro invaluable de los Vengadores.',
    equipamiento: ['Arco de tecnología avanzada', 'Flechas especiales', 'Traje de combate'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/313-hawkeye.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/313-hawkeye.jpg',
    ],
  },
  {
    nombre: 'Bruja Escarlata',
    nombreReal: 'Wanda Maximoff',
    anioAparicion: 1964,
    casa: 'Marvel',
    biografia: 'Empath mutante con poderes de telekinesis y manipulación de realidad. Ganó sus poderes en un experimento científico y se convirtió en heroína.',
    equipamiento: ['Energía caótica', 'Poderes mentales', 'Ropa roja encantada'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/579-scarlet-witch.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/579-scarlet-witch.jpg',
    ],
  },
  {
    nombre: 'Mercurio',
    nombreReal: 'Pietro Maximoff',
    anioAparicion: 1964,
    casa: 'Marvel',
    biografia: 'Mutante con velocidad sobrehumana. Hermano de Wanda, puede moverse a velocidades supersónicas permitiéndole reaccionar ante amenazas imperceptibles.',
    equipamiento: ['Traje acelerador', 'Auriculares especiales', 'Botas de velocidad'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/536-quicksilver.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/536-quicksilver.jpg',
    ],
  },
  {
    nombre: 'Daredevil',
    nombreReal: 'Matt Murdock',
    anioAparicion: 1964,
    casa: 'Marvel',
    biografia: 'Abogado defensor ciego que tras exposición a materiales radiactivos desarrolló sentidos agudizados. Protege las calles de Nueva York con combate técnico.',
    equipamiento: ['Bastón de combate', 'Traje de cuero rojo', 'Ropa negra de noche'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/201-daredevil.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/201-daredevil.jpg',
    ],
  },
  {
    nombre: 'Ant-Man',
    nombreReal: 'Scott Lang',
    anioAparicion: 1962,
    casa: 'Marvel',
    biografia: 'Ladrón reformado que obtuvo un traje que le permite cambiar de tamaño. Usa su astucia y la tecnología diseñada para salvar a su hija.',
    equipamiento: ['Traje reductivo', 'Control de hormigas', 'Casa reducida portátil'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/30-ant-man.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/30-ant-man.jpg',
    ],
  },
  {
    nombre: 'Avispa',
    nombreReal: 'Hope van Dyne',
    anioAparicion: 1979,
    casa: 'Marvel',
    biografia: 'Hija del inventor de la tecnología reducida, domina el traje de Avispa permitiéndole volar y reducir tamaño con precisión en combate.',
    equipamiento: ['Traje de Avispa', 'Alas vibrisas', 'Armas energéticas miniatura'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/708-wasp.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/708-wasp.jpg',
    ],
  },
  {
    nombre: 'Capitán América Invierno',
    nombreReal: 'Bucky Barnes',
    anioAparicion: 1941,
    casa: 'Marvel',
    biografia: 'Soldado amigo de Steve Rogers que perdió su brazo y recibió un brazo de metal. Luego redimido de su pasado bajo control mental.',
    equipamiento: ['Brazo metálico de vibranio', 'Cuchillos de vibranio', 'Uniforme táctico'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/714-winter-soldier.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/714-winter-soldier.jpg',
    ],
  },
  {
    nombre: 'Star-Lord',
    nombreReal: 'Peter Quill',
    anioAparicion: 1976,
    casa: 'Marvel',
    biografia: 'Líder de los Guardianes de la Galaxia. Humano criado en el espacio que usa armas especiales y naves para proteger la galaxia.',
    equipamiento: ['Pistolas de energía', 'Traje de combate espacial', 'Reproductor de música'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/630-star-lord.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/630-star-lord.jpg',
    ],
  },
  {
    nombre: 'Gamora',
    nombreReal: 'Gamora Zen Whoberi Ben Titan',
    anioAparicion: 1975,
    casa: 'Marvel',
    biografia: 'Asesina entrenada que rebelada contra su entrenador tirano, se convierte en guardiana de la galaxia. Experta en combate y armas letales.',
    equipamiento: ['Espada de energía', 'Armadura de combate', 'Tecnología biónica'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/275-gamora.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/275-gamora.jpg',
    ],
  },
];

const superherosDC = [
  {
    nombre: 'Superman',
    nombreReal: 'Clark Kent',
    anioAparicion: 1938,
    casa: 'DC',
    biografia: 'Alienígena kryptoniano criado en Kansas. Posee fuerza sobrehumana, vuelo, visión de rayos X y es prácticamente indestructible.',
    equipamiento: ['Capa kryptoniana', 'Uniforme de DC', 'Símbolo de esperanza'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/644-superman.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/644-superman.jpg',
    ],
  },
  {
    nombre: 'Batman',
    nombreReal: 'Bruce Wayne',
    anioAparicion: 1939,
    casa: 'DC',
    biografia: 'Multimillonario que tras presenciar la muerte de sus padres, se entrena en combate y tecnología. Protege Gotham City usando inteligencia y gadgets.',
    equipamiento: ['Traje blindado', 'Batarang', 'Batmóvil'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/70-batman.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/70-batman.jpg',
    ],
  },
  {
    nombre: 'Wonder Woman',
    nombreReal: 'Diana Prince',
    anioAparicion: 1941,
    casa: 'DC',
    biografia: 'Princesa amazona criada como guerrera sagrada. Posee fuerza divina, velocidad sobrehumana y el Lazo de la Verdad que no puede mentir.',
    equipamiento: ['Lazo de la Verdad', 'Brazaletes indestructibles', 'Espada de inmortalidad'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/720-wonder-woman.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/720-wonder-woman.jpg',
    ],
  },
  {
    nombre: 'Flash',
    nombreReal: 'Barry Allen',
    anioAparicion: 1956,
    casa: 'DC',
    biografia: 'Forense que ganó velocidad suprasónica tras accidente de laboratorio. Puede correr a velocidad de la luz permitiéndole detener el tiempo.',
    equipamiento: ['Anillo de energía', 'Uniforme del Rayo', 'Cinturón de herramientas'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/263-flash.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/263-flash.jpg',
    ],
  },
  {
    nombre: 'Green Lantern',
    nombreReal: 'Hal Jordan',
    anioAparicion: 1940,
    casa: 'DC',
    biografia: 'Piloto de reconocimiento que recibe anillo de poder de un alienígena moribundo. El anillo canaliza la voluntad del usuario para crear objetos de energía.',
    equipamiento: ['Anillo de poder', 'Uniforme de energía', 'Sarmiento de poder'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/298-green-lantern.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/298-green-lantern.jpg',
    ],
  },
  {
    nombre: 'Aquaman',
    nombreReal: 'Arthur Curry',
    anioAparicion: 1941,
    casa: 'DC',
    biografia: 'Rey de Atlantis con control sobre los océanos y capacidad de respirar bajo agua. Posee fuerza sobrehumana y telepatía marina.',
    equipamiento: ['Tridente de oro', 'Armadura acuática', 'Corona de Atlantis'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/38-aquaman.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/38-aquaman.jpg',
    ],
  },
  {
    nombre: 'Cyborg',
    nombreReal: 'Victor Stone',
    anioAparicion: 1980,
    casa: 'DC',
    biografia: 'Atleta joven que tras accidente recibe cuerpo cibernético avanzado. Se convierte en miembro de la Liga de la Justicia con capacidades tecnológicas.',
    equipamiento: ['Cuerpo biónico', 'Cañones de plasma', 'CPU superinteligente'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/194-cyborg.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/194-cyborg.jpg',
    ],
  },
  {
    nombre: 'Hawkman',
    nombreReal: 'Carter Hall',
    anioAparicion: 1940,
    casa: 'DC',
    biografia: 'Arqueólogo que descubre metal alienígena que lo hace inmortal. Desarrolla alas y armadura para volar combatiendo el crimen desde los cielos.',
    equipamiento: ['Alas metálicas', 'Armadura de combate', 'Lanza mágica'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/315-hawkman.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/315-hawkman.jpg',
    ],
  },
  {
    nombre: 'Black Canary',
    nombreReal: 'Dinah Lance',
    anioAparicion: 1947,
    casa: 'DC',
    biografia: 'Heroína que posee grito sónico capaz de destruir prácticamente cualquier cosa. Experta en combate y miembro de los Birds of Prey.',
    equipamiento: ['Collar sónico', 'Uniforme de combate', 'Dispositivos de vigilancia'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/101-black-canary.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/101-black-canary.jpg',
    ],
  },
  {
    nombre: 'Green Arrow',
    nombreReal: 'Oliver Queen',
    anioAparicion: 1941,
    casa: 'DC',
    biografia: 'Multimillonario que pierde su fortuna y se convierte en arquero de precisión. Utiliza flechas especiales y lucha por la justicia social.',
    equipamiento: ['Arco verde', 'Flechas especiales', 'Bolsa de herramientas'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/297-green-arrow.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/297-green-arrow.jpg',
    ],
  },
  {
    nombre: 'Atom',
    nombreReal: 'Ray Palmer',
    anioAparicion: 1961,
    casa: 'DC',
    biografia: 'Científico que inventa traje que le permite cambiar tamaño. Puede reducirse a tamaño atómico manteniendo su fuerza normal.',
    equipamiento: ['Traje de reducción', 'Cinturón de energía', 'Anillo de control'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/48-atom.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/48-atom.jpg',
    ],
  },
  {
    nombre: 'Zatanna',
    nombreReal: 'Zatanna Zatara',
    anioAparicion: 1964,
    casa: 'DC',
    biografia: 'Maga que ejecuta hechizos hablando al revés. Heredera de un legado de magos, protege el mundo de amenazas mágicas.',
    equipamiento: ['Varita mágica', 'Talisman de protección', 'Libro de hechizos'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/724-zatanna.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/724-zatanna.jpg',
    ],
  },
  {
    nombre: 'Vixen',
    nombreReal: 'Mari McCabe',
    anioAparicion: 1981,
    casa: 'DC',
    biografia: 'Heroína que utiliza un tótem mágico africano para invocar habilidades de animales. Combina fuerza animal con combate estratégico.',
    equipamiento: ['Tótem mágico', 'Uniforme africano', 'Collar de poder animal'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/703-vixen.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/703-vixen.jpg',
    ],
  },
  {
    nombre: 'Firestorm',
    nombreReal: 'Ronnie Raymond / Martin Stein',
    anioAparicion: 1978,
    casa: 'DC',
    biografia: 'Fusión accidental de dos jóvenes que crean una matriz de poder nuclear. Puede transmutate materia y manipular energía nuclear.',
    equipamiento: ['Matriz nuclear', 'Uniforme de fuego', 'Anillo de plasma'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/260-firestorm.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/260-firestorm.jpg',
    ],
  },
  {
    nombre: 'Mera',
    nombreReal: 'Mera',
    anioAparicion: 1963,
    casa: 'DC',
    biografia: 'Reina de Xebel, poderosa maga acuática que puede controlar agua y crear estructuras de agua sólida. Esposa de Aquaman.',
    equipamiento: ['Corona marina', 'Armadura de agua', 'Cetro de poder'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/444-mera.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/444-mera.jpg',
    ],
  },
  {
    nombre: 'Starfire',
    nombreReal: 'Koriand\'r',
    anioAparicion: 1980,
    casa: 'DC',
    biografia: 'Princesa alienígena del sistema Tamaraniano que se exilia en la Tierra. Posee vuelo, proyección de energía y super fuerza.',
    equipamiento: ['Uniforme tamaraniano', 'Joya de poder', 'Cinturón de energía'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/632-starfire.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/632-starfire.jpg',
    ],
  },
  {
    nombre: 'Raven',
    nombreReal: 'Rachel Roth',
    anioAparicion: 1980,
    casa: 'DC',
    biografia: 'Empath medio-demonio con poderes m ísticos. Lucha contra su herencia oscura siendo miembro de los Titanes.',
    equipamiento: ['Capa negra', 'Amuletos protectores', 'Energía mística'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/542-raven.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/542-raven.jpg',
    ],
  },
  {
    nombre: 'Robin',
    nombreReal: 'Dick Grayson',
    anioAparicion: 1940,
    casa: 'DC',
    biografia: 'Joven acróbata adoptado por Batman que se convierte en experto detective y combatiente. Líder de los Titanes como Nightwing.',
    equipamiento: ['Batarang', 'Cuerda de combate', 'Equipo de detección'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/561-robin.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/561-robin.jpg',
    ],
  },
  {
    nombre: 'Speedy',
    nombreReal: 'Roy Harper',
    anioAparicion: 1941,
    casa: 'DC',
    biografia: 'Arquero experto entrenado por Oliver Queen quien se convierte en Red Arrow. Utiliza flechas especiales y tácticas de combate.',
    equipamiento: ['Arco de precisión', 'Flechas especiales', 'Arsenal de combate'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/619-speedy.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/619-speedy.jpg',
    ],
  },
  {
    nombre: 'Beast Boy',
    nombreReal: 'Garfield Logan',
    anioAparicion: 1965,
    casa: 'DC',
    biografia: 'Joven con habilidad de transformarse en cual quier animal del planeta. Miembro de los Titanes que combina humor con combate efectivo.',
    equipamiento: ['Uniforme de tela especial', 'Dispositivos de apoyo', 'Armas de combate'],
    imagenes: [
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/76-beast-boy.jpg',
      'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/lg/76-beast-boy.jpg',
    ],
  },
];

async function seedDatabase() {
  try {
    // Conectar a MongoDB
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Conectado a MongoDB');

    // Limpiar la colección de superhéroes
    const deleteResult = await Superhero.deleteMany({});
    console.log(`🗑️ Se eliminaron ${deleteResult.deletedCount} superhéroes anteriores`);

    // Insertar Marvel
    const marvelResult = await Superhero.insertMany(superheroesMarvel);
    console.log(`✅ Se insertaron ${marvelResult.length} superhéroes de Marvel`);

    // Insertar DC
    const dcResult = await Superhero.insertMany(superherosDC);
    console.log(`✅ Se insertaron ${dcResult.length} superhéroes de DC`);

    // Mostrar estadísticas
    const total = await Superhero.countDocuments();
    const marvelCount = await Superhero.countDocuments({ casa: 'Marvel' });
    const dcCount = await Superhero.countDocuments({ casa: 'DC' });

    console.log('\n📊 Estadísticas finales:');
    console.log(`  Total de superhéroes: ${total}`);
    console.log(`  Marvel: ${marvelCount}`);
    console.log(`  DC: ${dcCount}`);

    console.log('\n🎉 Seed completado exitosamente!');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error durante el seed:', error);
    process.exit(1);
  }
}

// Ejecutar seed
seedDatabase();
