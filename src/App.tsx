/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause, Heart, Sparkles, Moon, Sun, Skull } from 'lucide-react';

// --- DATA ---
const trinityRevelations = [
  { title: "El Bending", text: "La tensión del alma buscando a Dios. Al estirar la cuerda, la nota se eleva hacia el cielo, un gemido que anhela la perfección divina antes de volver a su centro." },
  { title: "El Slide", text: "El Espíritu Santo deslizándose sobre las aguas. El cristal sobre las cuerdas borra las fronteras entre las notas, creando un flujo continuo de gracia que lo inunda todo." },
  { title: "Compás de 12 Barras", text: "La estructura perfecta de la creación. Tres líneas de cuatro compases. La Trinidad manifestada en el tiempo: la afirmación (Padre), la repetición sufriente (Hijo) y la resolución (Espíritu)." },
  { title: "Afinación Abierta", text: "El corazón dispuesto a recibir la gracia. La guitarra, sin ser pisada, ya resuena en un acorde perfecto. Así debe estar el alma: afinada por defecto hacia la divinidad." },
  { title: "Llamada y Respuesta", text: "La oración del hombre y la voz de Dios. La voz canta su dolor y la guitarra responde con consuelo. Un diálogo eterno entre la tierra y el cielo." },
  { title: "Acorde V7", text: "La tensión apocalíptica. El acorde dominante exige resolución, creando una disonancia que refleja nuestro estado caído, clamando por el regreso al acorde tónico, nuestro hogar en Dios." }
];

const revelations = [
  { id: 1, quote: "Y vi un cielo nuevo y una tierra nueva.", reference: "Apocalipsis 21:1", bluesSong: "John the Revelator", artist: "Blind Willie Johnson", explanation: "El lamento de la guitarra resuena como la voz del profeta en Patmos. La tierra gime, pero el acorde final promete redención." },
  { id: 2, quote: "Aunque ande en valle de sombra de muerte, no temeré mal alguno.", reference: "Salmos 23:4", bluesSong: "Death Don't Have No Mercy", artist: "Rev. Gary Davis", explanation: "La muerte camina por las calles, pero el ritmo constante del pulgar sobre las cuerdas graves nos recuerda que hay un pastor guiando nuestros pasos en la oscuridad." },
  { id: 3, quote: "Porque la paga del pecado es muerte, mas la dádiva de Dios es vida eterna.", reference: "Romanos 6:23", bluesSong: "Nobody's Fault but Mine", artist: "Blind Willie Johnson", explanation: "Asumir la culpa es el primer paso del blues y de la salvación. La voz rasgada confiesa la falta, mientras el slide busca la luz de la gracia." },
  { id: 4, quote: "Velad, pues, porque no sabéis el día ni la hora.", reference: "Mateo 25:13", bluesSong: "Keep Your Lamp Trimmed and Burning", artist: "Blind Willie Johnson", explanation: "Un ritmo urgente, casi apocalíptico. La guitarra nos advierte que la noche es oscura y el aceite escaso. Mantén la llama viva." },
  { id: 5, quote: "Padre, en tus manos encomiendo mi espíritu.", reference: "Lucas 23:46", bluesSong: "Jesus Make Up My Dying Bed", artist: "Blind Willie Johnson", explanation: "El lecho de muerte se convierte en un altar. El blues aquí no es desesperación, sino la entrega final al consuelo divino." },
  { id: 6, quote: "La luz en las tinieblas resplandece, y las tinieblas no prevalecieron contra ella.", reference: "Juan 1:5", bluesSong: "Dark Was the Night, Cold Was the Ground", artist: "Blind Willie Johnson", explanation: "Una obra maestra sin palabras. El gemido humano y el llanto de la guitarra se funden en el Getsemaní, esperando la luz del alba." },
  { id: 7, quote: "Cercano está Jehová a los quebrantados de corazón.", reference: "Salmos 34:18", bluesSong: "Lord I Just Can't Keep From Crying", artist: "Blind Willie Johnson", explanation: "Las lágrimas son la oración que Dios más escucha. El llanto del blues es el lenguaje del alma que se sabe sostenida por el Creador." },
  { id: 8, quote: "Oye, hijo mío, la instrucción de tu padre.", reference: "Proverbios 1:8", bluesSong: "Mother's Children Have a Hard Time", artist: "Blind Willie Johnson", explanation: "La orfandad terrenal refleja nuestra sed de eternidad. El ritmo áspero nos recuerda que, aunque el mundo sea duro, hay un hogar celestial." },
  { id: 9, quote: "El alma que pecare, esa morirá.", reference: "Ezequiel 18:20", bluesSong: "It's Nobody's Fault but Mine", artist: "Blind Willie Johnson", explanation: "La responsabilidad individual ante el juicio. Cada nota pulsada es una confesión, cada silencio un arrepentimiento." },
  { id: 10, quote: "Sin derramamiento de sangre no se hace remisión.", reference: "Hebreos 9:22", bluesSong: "I Know His Blood Can Make Me Whole", artist: "Blind Willie Johnson", explanation: "La fe cruda y directa. El blues se convierte en un testimonio de sanación, donde la herida del mundo encuentra su cura en la cruz." },
  { id: 11, quote: "Voz del que clama en el desierto.", reference: "Marcos 1:3", bluesSong: "Preachin' Blues", artist: "Son House", explanation: "La guitarra se convierte en el púlpito. El bluesman predica no con teología refinada, sino con la urgencia del que ha visto el abismo." },
  { id: 12, quote: "Mejor es confiar en Jehová que confiar en el hombre.", reference: "Salmos 118:8", bluesSong: "Grinnin' In Your Face", artist: "Son House", explanation: "A capella y palmas. Despojado de todo instrumento, el alma se presenta desnuda ante Dios, sabiendo que las sonrisas del mundo son engañosas." },
  { id: 13, quote: "Porque mis días se consumen como humo.", reference: "Salmos 102:3", bluesSong: "Hard Time Killin' Floor Blues", artist: "Skip James", explanation: "El tono etéreo y agudo refleja la fragilidad de la vida. Caminamos sobre el suelo del matadero, pero la melodía busca ascender." },
  { id: 14, quote: "Líbrame de la boca del león.", reference: "Salmos 22:21", bluesSong: "Devil Got My Woman", artist: "Skip James", explanation: "La lucha espiritual encarnada en lo terrenal. El acorde menor y la afinación cruzada crean un laberinto del que solo la gracia puede rescatarnos." },
  { id: 15, quote: "Clama a mí, y yo te responderé.", reference: "Jeremías 33:3", bluesSong: "Jesus Is On The Mainline", artist: "Mississippi Fred McDowell", explanation: "La oración como una línea telefónica directa. El slide hipnótico nos asegura que la conexión nunca se corta." },
  { id: 16, quote: "Porque es necesario que todos nosotros comparezcamos ante el tribunal de Cristo.", reference: "2 Corintios 5:10", bluesSong: "You Gotta Move", artist: "Mississippi Fred McDowell", explanation: "Un mandato ineludible. El ritmo pesado y arrastrado nos recuerda que, ricos o pobres, todos caminaremos hacia el juicio final." },
  { id: 17, quote: "Alzaré mis ojos a los montes.", reference: "Salmos 121:1", bluesSong: "Up Above My Head", artist: "Sister Rosetta Tharpe", explanation: "El júbilo explosivo de la salvación. La guitarra eléctrica ruge con alegría, sabiendo que hay música en el aire celestial." },
  { id: 18, quote: "Y las aguas crecieron, y alzaron el arca.", reference: "Génesis 7:17", bluesSong: "Didn't It Rain", artist: "Sister Rosetta Tharpe", explanation: "El diluvio purificador. El ritmo acelerado imita la lluvia cayendo, lavando los pecados del mundo antiguo." },
  { id: 19, quote: "Y me mostró un río limpio de agua de vida.", reference: "Apocalipsis 22:1", bluesSong: "Down By The Riverside", artist: "Sister Rosetta Tharpe", explanation: "Dejar las armas de guerra en la orilla. El blues se transforma en marcha triunfal hacia la paz eterna." },
  { id: 20, quote: "He aquí, yo hago nuevas todas las cosas.", reference: "Apocalipsis 21:5", bluesSong: "Strange Things Happening Every Day", artist: "Sister Rosetta Tharpe", explanation: "Los milagros cotidianos. El swing contagioso nos invita a ver la mano de Dios obrando en medio del caos del mundo." },
  { id: 21, quote: "Enjugará Dios toda lágrima de los ojos de ellos.", reference: "Apocalipsis 21:4", bluesSong: "Trouble Soon Be Over", artist: "Blind Willie Johnson", explanation: "La promesa del descanso. La voz ronca se suaviza al contemplar el final del sufrimiento terrenal." },
  { id: 22, quote: "Verán su rostro, y su nombre estará en sus frentes.", reference: "Apocalipsis 22:4", bluesSong: "Bye and Bye I'm Goin' to See the King", artist: "Blind Willie Johnson", explanation: "La esperanza escatológica. El slide asciende, imitando el vuelo del alma hacia la presencia del Rey." },
  { id: 23, quote: "Mas la senda de los justos es como la luz de la aurora.", reference: "Proverbios 4:18", bluesSong: "Sweeter As The Years Go By", artist: "Blind Willie Johnson", explanation: "La maduración de la fe. A pesar del dolor del blues, la melodía revela que el amor divino se vuelve más dulce con el tiempo." },
  { id: 24, quote: "Dios es nuestro amparo y fortaleza.", reference: "Salmos 46:1", bluesSong: "I'm Gonna Run to the City of Refuge", artist: "Blind Willie Johnson", explanation: "La huida del juicio. Un ritmo frenético que impulsa al pecador a buscar asilo en la gracia inmerecida." },
  { id: 25, quote: "El que bebiere del agua que yo le daré, no tendrá sed jamás.", reference: "Juan 4:14", bluesSong: "Praise God I'm Satisfied", artist: "Blind Willie Johnson", explanation: "La saciedad espiritual. El blues encuentra su resolución; el lamento se convierte en alabanza pura y satisfecha." },
  { id: 26, quote: "Y tenía doce puertas.", reference: "Apocalipsis 21:12", bluesSong: "Twelve Gates to the City", artist: "Rev. Gary Davis", explanation: "La amplitud de la salvación. El fingerpicking intrincado teje los caminos por los que todas las naciones entrarán a la Nueva Jerusalén." },
  { id: 27, quote: "De la fuerza salió dulzura.", reference: "Jueces 14:14", bluesSong: "Samson and Delilah", artist: "Rev. Gary Davis", explanation: "La fuerza física frente a la debilidad espiritual. La guitarra golpea como los pilares del templo cayendo." },
  { id: 28, quote: "Cantad a Jehová cántico nuevo.", reference: "Salmos 96:1", bluesSong: "I Belong to the Band", artist: "Rev. Gary Davis", explanation: "La comunión de los santos. El blues solitario se une al coro celestial, proclamando la pertenencia al pueblo de Dios." },
  { id: 29, quote: "La religión pura y sin mácula delante de Dios.", reference: "Santiago 1:27", bluesSong: "Pure Religion", artist: "Rev. Gary Davis", explanation: "Más allá de los ritos vacíos. La guitarra sincopada exige una fe viva, que actúe y ame en medio de la adversidad." },
  { id: 30, quote: "Yo soy la luz del mundo.", reference: "Juan 8:12", bluesSong: "I Am the Light of this World", artist: "Rev. Gary Davis", explanation: "La declaración final. El blues, nacido en la oscuridad, encuentra su propósito al reflejar la luz que ilumina a todo hombre." }
];

const darkRevelations = [
  { id: 1, quote: "Y el diablo, que los engañaba, fue lanzado al lago de fuego.", reference: "Apocalipsis 20:10", bluesSong: "Me And The Devil Blues", artist: "Robert Johnson", explanation: "El pacto está sellado. La guitarra llora no por redención, sino por la condena inminente." },
  { id: 2, quote: "Porque ancha es la puerta, y espacioso el camino que lleva a la perdición.", reference: "Mateo 7:13", bluesSong: "Cross Road Blues", artist: "Robert Johnson", explanation: "En la encrucijada, la elección es fácil. El ritmo acelerado refleja la desesperación." },
  { id: 3, quote: "El vino es escarnecedor, la sidra alborotadora.", reference: "Proverbios 20:1", bluesSong: "Sloppy Drunk Blues", artist: "Sonny Boy Williamson I", explanation: "El ahogo en el vicio. La armónica gime como un alma que busca en la botella el consuelo." },
  { id: 4, quote: "Por tanto, el infierno ensanchó su garganta.", reference: "Isaías 5:14", bluesSong: "I'm A Steady Rollin' Man", artist: "Robert Johnson", explanation: "El orgullo antes de la caída. El ritmo constante es la marcha incesante hacia el abismo." },
  { id: 5, quote: "Y los hombres amaron más las tinieblas que la luz.", reference: "Juan 3:19", bluesSong: "Dark Night Blues", artist: "Blind Willie McTell", explanation: "La ceguera voluntaria. La guitarra teje una red de sombras donde el alma se esconde." },
  { id: 6, quote: "Como perro que vuelve a su vómito, así es el necio.", reference: "Proverbios 26:11", bluesSong: "Crawling King Snake", artist: "John Lee Hooker", explanation: "La fascinación por el mal. El ritmo hipnótico arrastra al oyente de vuelta a la tentación." },
  { id: 7, quote: "Porque raíz de todos los males es el amor al dinero.", reference: "1 Timoteo 6:10", bluesSong: "Money (That's What I Want)", artist: "Barrett Strong", explanation: "La avaricia que corrompe. El ritmo crudo exige lo terrenal, olvidando lo eterno." },
  { id: 8, quote: "Y su ruina fue grande.", reference: "Mateo 7:27", bluesSong: "Hard Time Killin' Floor Blues", artist: "Skip James", explanation: "El matadero del alma. La afinación menor crea una atmósfera de desolación absoluta." },
  { id: 9, quote: "El que siembra iniquidad segará vanidad.", reference: "Proverbios 22:8", bluesSong: "Evil Is Goin' On", artist: "Howlin' Wolf", explanation: "La presencia palpable del mal. La voz rasposa anuncia que la cosecha del pecado ha llegado." },
  { id: 10, quote: "Y no es maravilla, porque el mismo Satanás se disfraza como ángel de luz.", reference: "2 Corintios 11:14", bluesSong: "Hellhound On My Trail", artist: "Robert Johnson", explanation: "La paranoia del pecador. Cada nota arrastrada es un paso del sabueso infernal." }
];

const crossroadsPacts = [
  { title: "El Tritono", text: "El Diabolus in Musica. La disonancia perfecta que rompe la armonía celestial. Tres tonos enteros que abren la puerta al abismo." },
  { title: "La Afinación del Diablo", text: "Cross-note tuning. Afinar la guitarra en un acorde menor. El instrumento llora por defecto, condenado a la melancolía eterna." },
  { title: "El Ritmo Sincopado", text: "El latido a contratiempo. Robarle el tiempo a Dios para dárselo al cuerpo. La carne se rebela contra el espíritu." },
  { title: "La Nota Blue", text: "La nota que no pertenece. La tercera menor sobre un acorde mayor. La mancha del pecado en la pureza de la escala." },
  { title: "El Lamento del Slide", text: "El grito del alma condenada. El metal sobre las cuerdas imita el llanto humano en la oscuridad." },
  { title: "El Acorde de Séptima", text: "La tensión sin resolución. El deseo insatisfecho que empuja al hombre a buscar más, alejándolo de la paz." }
];

// --- AUDIO ENGINE ---
const fetchItunesPreview = async (artist: string, song: string) => {
  try {
    const term = encodeURIComponent(`${artist} ${song}`);
    const res = await fetch(`https://itunes.apple.com/search?term=${term}&entity=song&limit=1`);
    const data = await res.json();
    if (data.results && data.results.length > 0) {
      return data.results[0].previewUrl;
    }
    return null;
  } catch (e) {
    console.error("Error fetching audio:", e);
    return null;
  }
};

const playTrinityChord = () => {
  const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
  if (!AudioContextClass) return null;
  
  const ctx = new AudioContextClass();
  const masterGain = ctx.createGain();
  masterGain.connect(ctx.destination);
  masterGain.gain.setValueAtTime(0, ctx.currentTime);
  masterGain.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 2);
  
  const frequencies = [110.00, 138.59, 164.81]; // A2, C#3, E3 (A Major)
  
  const oscillators = frequencies.map(freq => {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = freq;
    osc.connect(masterGain);
    osc.start();
    return osc;
  });

  return {
    stop: () => {
      masterGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 2);
      setTimeout(() => {
        oscillators.forEach(osc => osc.stop());
        ctx.close();
      }, 2000);
    }
  };
};

const playTritoneChord = () => {
  const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
  if (!AudioContextClass) return null;
  
  const ctx = new AudioContextClass();
  const masterGain = ctx.createGain();
  masterGain.connect(ctx.destination);
  masterGain.gain.setValueAtTime(0, ctx.currentTime);
  masterGain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.5);
  
  const frequencies = [110.00, 155.56]; // A2, D#3 (Tritone)
  
  const oscillators = frequencies.map(freq => {
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = freq;
    osc.connect(masterGain);
    osc.start();
    return osc;
  });

  return {
    stop: () => {
      masterGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 1);
      setTimeout(() => {
        oscillators.forEach(osc => osc.stop());
        ctx.close();
      }, 1000);
    }
  };
};

// --- MAIN COMPONENT ---
export default function App() {
  const [viewDate, setViewDate] = useState(() => {
    const d = new Date();
    d.setHours(0,0,0,0);
    return d;
  });
  
  const [amens, setAmens] = useState<Set<string>>(new Set());
  const [pacts, setPacts] = useState<Set<string>>(new Set());
  const [isDarkRealm, setIsDarkRealm] = useState(false);
  const [showRevelation, setShowRevelation] = useState(false);
  const [revelationCount, setRevelationCount] = useState(0);
  
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthRef = useRef<{stop: () => void} | null>(null);

  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0,0,0,0);
    return d;
  }, []);

  const isToday = viewDate.getTime() === today.getTime();
  
  // Calculate index based on date
  const dayIndex = useMemo(() => {
    const epoch = Math.floor(viewDate.getTime() / (1000 * 60 * 60 * 24));
    return Math.abs(epoch);
  }, [viewDate]);
  
  const currentRev = isDarkRealm 
    ? darkRevelations[dayIndex % darkRevelations.length] 
    : revelations[dayIndex % revelations.length];
  const dateStr = viewDate.toISOString().split('T')[0];
  const hasAmenToday = isDarkRealm ? pacts.has(dateStr) : amens.has(dateStr);

  // Audio Effect
  useEffect(() => {
    let isMounted = true;
    
    const loadAudio = async () => {
      setIsLoadingAudio(true);
      setAudioUrl(null);
      if (audioRef.current) {
        audioRef.current.pause();
        setIsPlaying(false);
      }
      
      const url = await fetchItunesPreview(currentRev.artist, currentRev.bluesSong);
      
      if (isMounted) {
        setAudioUrl(url);
        setIsLoadingAudio(false);
        if (url) {
          if (!audioRef.current) {
            audioRef.current = new Audio(url);
            audioRef.current.addEventListener('ended', () => setIsPlaying(false));
          } else {
            audioRef.current.src = url;
          }
          // Autoplay
          audioRef.current.play().then(() => {
            if (isMounted) setIsPlaying(true);
          }).catch(() => {
            if (isMounted) setIsPlaying(false);
          });
        }
      }
    };

    loadAudio();

    return () => { 
      isMounted = false; 
    };
  }, [currentRev]);

  const togglePlay = () => {
    if (!audioRef.current || !audioUrl) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const goPrevDay = () => {
    const newDate = new Date(viewDate);
    newDate.setDate(newDate.getDate() - 1);
    setViewDate(newDate);
  };

  const goNextDay = () => {
    if (isToday) return;
    const newDate = new Date(viewDate);
    newDate.setDate(newDate.getDate() + 1);
    setViewDate(newDate);
  };

  const handleInteraction = () => {
    if (hasAmenToday) return;

    if (isDarkRealm) {
      const newPacts = new Set(pacts);
      newPacts.add(dateStr);
      setPacts(newPacts);

      if (newPacts.size > 0 && newPacts.size % 3 === 0) {
        setRevelationCount(Math.floor(newPacts.size / 3) - 1);
        setShowRevelation(true);
        synthRef.current = playTritoneChord();
      }
    } else {
      const newAmens = new Set(amens);
      newAmens.add(dateStr);
      setAmens(newAmens);

      if (newAmens.size > 0 && newAmens.size % 3 === 0) {
        setRevelationCount(Math.floor(newAmens.size / 3) - 1);
        setShowRevelation(true);
        synthRef.current = playTrinityChord();
      }
    }
  };

  const closeRevelation = () => {
    setShowRevelation(false);
    if (synthRef.current) {
      synthRef.current.stop();
      synthRef.current = null;
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
  };

  return (
    <div className={`h-[100dvh] w-full flex items-center justify-center overflow-hidden font-sans transition-colors duration-1000 ${isDarkRealm ? 'bg-black selection:bg-red-900' : 'bg-black selection:bg-blue-900'}`}>
      <div className={`relative w-full h-full max-w-md flex flex-col sm:aspect-[1080/2340] sm:h-auto sm:max-h-[90dvh] sm:rounded-[2.5rem] sm:border sm:shadow-2xl overflow-hidden pt-safe transition-colors duration-1000 ${isDarkRealm ? 'bg-black text-neutral-300 sm:border-red-900/30' : 'bg-neutral-950 text-neutral-200 sm:border-neutral-800'}`}>
        
        {/* Header */}
        <header className={`flex items-center justify-between p-4 border-b shrink-0 transition-colors duration-1000 ${isDarkRealm ? 'border-red-900/30' : 'border-neutral-900'}`}>
          <button onClick={goPrevDay} className="p-2 text-neutral-500 hover:text-white transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <div className="flex flex-col items-center">
            <h1 className="text-xs font-semibold tracking-widest uppercase text-neutral-400">
              {formatDate(viewDate)}
            </h1>
            <button 
              onClick={() => setIsDarkRealm(!isDarkRealm)}
              className={`mt-1 flex items-center gap-1 text-[10px] uppercase tracking-widest font-bold transition-colors ${isDarkRealm ? 'text-red-500 hover:text-red-400' : 'text-blue-400 hover:text-blue-300'}`}
            >
              {isDarkRealm ? <Moon className="w-3 h-3" /> : <Sun className="w-3 h-3" />}
              {isDarkRealm ? 'Encrucijada' : 'Divinidad'}
            </button>
          </div>

          <button 
            onClick={goNextDay} 
            disabled={isToday} 
            className={`p-2 transition-colors ${isToday ? 'text-neutral-900 cursor-not-allowed' : 'text-neutral-500 hover:text-white'}`}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6 flex flex-col gap-10">
          
          {/* Quote */}
          <div className="text-center space-y-6 mt-4">
            <p className={`text-2xl md:text-3xl font-serif italic leading-snug transition-colors duration-1000 ${isDarkRealm ? 'text-red-100' : 'text-neutral-100'}`}>
              "{currentRev.quote}"
            </p>
            <p className={`text-xs font-bold tracking-[0.2em] uppercase transition-colors duration-1000 ${isDarkRealm ? 'text-red-800' : 'text-neutral-500'}`}>
              — {currentRev.reference}
            </p>
          </div>

          {/* Audio Player */}
          <div className={`rounded-2xl p-4 flex items-center gap-4 border backdrop-blur-sm transition-colors duration-1000 ${isDarkRealm ? 'bg-red-950/20 border-red-900/30' : 'bg-neutral-900/50 border-neutral-800/50'}`}>
            <button 
              onClick={togglePlay} 
              disabled={isLoadingAudio || !audioUrl} 
              className={`w-12 h-12 rounded-full flex items-center justify-center text-white transition-colors shrink-0 disabled:opacity-50 disabled:cursor-not-allowed ${isDarkRealm ? 'bg-red-900 hover:bg-red-800' : 'bg-neutral-800 hover:bg-neutral-700'}`}
            >
              {isLoadingAudio ? (
                <Sparkles className={`w-5 h-5 animate-spin ${isDarkRealm ? 'text-red-400' : 'text-neutral-400'}`} />
              ) : isPlaying ? (
                <Pause className="w-5 h-5" />
              ) : (
                <Play className="w-5 h-5 ml-1" />
              )}
            </button>
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-medium truncate transition-colors duration-1000 ${isDarkRealm ? 'text-red-200' : 'text-neutral-200'}`}>{currentRev.bluesSong}</p>
              <p className={`text-xs truncate transition-colors duration-1000 ${isDarkRealm ? 'text-red-500/70' : 'text-neutral-500'}`}>{currentRev.artist}</p>
            </div>
            {isLoadingAudio && (
              <span className={`text-[9px] font-bold uppercase tracking-widest animate-pulse transition-colors duration-1000 ${isDarkRealm ? 'text-red-600' : 'text-neutral-600'}`}>
                {isDarkRealm ? 'Invocando...' : 'Sintonizando...'}
              </span>
            )}
          </div>

          {/* Explanation */}
          <div className="space-y-4 pb-8">
            <h2 className={`text-[10px] font-bold tracking-[0.3em] uppercase text-center flex items-center justify-center gap-2 transition-colors duration-1000 ${isDarkRealm ? 'text-red-800' : 'text-neutral-600'}`}>
              <span className={`w-8 h-px ${isDarkRealm ? 'bg-red-900/50' : 'bg-neutral-800'}`}></span>
              {isDarkRealm ? 'La Tentación' : 'El Camino'}
              <span className={`w-8 h-px ${isDarkRealm ? 'bg-red-900/50' : 'bg-neutral-800'}`}></span>
            </h2>
            <p className={`leading-relaxed text-sm text-justify font-serif transition-colors duration-1000 ${isDarkRealm ? 'text-red-200/70' : 'text-neutral-400'}`}>
              {currentRev.explanation}
            </p>
          </div>
        </main>

        {/* Footer */}
        <footer className={`p-6 bg-gradient-to-t to-transparent shrink-0 transition-colors duration-1000 ${isDarkRealm ? 'from-black via-black' : 'from-neutral-950 via-neutral-950'}`}>
          <button 
            onClick={handleInteraction}
            disabled={hasAmenToday}
            className={`w-full py-4 rounded-xl font-bold tracking-widest uppercase transition-all duration-500 flex items-center justify-center gap-3 text-xs
              ${hasAmenToday 
                ? (isDarkRealm ? 'bg-red-950/50 text-red-900 border border-red-900/30 cursor-not-allowed' : 'bg-neutral-900 text-neutral-600 border border-neutral-800 cursor-not-allowed')
                : (isDarkRealm ? 'bg-red-900 text-black hover:bg-red-800 active:scale-[0.98] shadow-[0_0_20px_rgba(220,38,38,0.2)]' : 'bg-neutral-100 text-black hover:bg-white active:scale-[0.98] shadow-[0_0_20px_rgba(255,255,255,0.1)]')}`}
          >
            {isDarkRealm ? (
              <Skull className={`w-4 h-4 ${hasAmenToday ? 'text-red-900' : ''}`} />
            ) : (
              <Heart className={`w-4 h-4 ${hasAmenToday ? 'fill-neutral-800 text-neutral-800' : ''}`} />
            )}
            {hasAmenToday 
              ? (isDarkRealm ? 'Pacto Sellado' : 'Amén Concedido') 
              : (isDarkRealm ? 'Firmar Pacto' : 'Amén - Conectar con Dios')}
          </button>
        </footer>

        {/* Revelation Modal */}
        {showRevelation && (
          <div 
            className={`absolute inset-0 z-50 flex items-center justify-center p-6 backdrop-blur-xl cursor-pointer transition-all duration-1000 ${isDarkRealm ? 'bg-black/90' : 'bg-black/80'}`}
            onClick={closeRevelation}
          >
            <div className="text-center space-y-10 max-w-sm animate-in fade-in zoom-in duration-1000 slide-in-from-bottom-4">
              <div className="relative">
                <div className={`absolute inset-0 blur-2xl rounded-full ${isDarkRealm ? 'bg-red-600/20' : 'bg-white/20'}`}></div>
                {isDarkRealm ? (
                  <Skull className="w-16 h-16 text-red-600 mx-auto animate-pulse relative z-10" strokeWidth={1} />
                ) : (
                  <Sparkles className="w-16 h-16 text-white mx-auto animate-pulse relative z-10" strokeWidth={1} />
                )}
              </div>
              
              <div className="space-y-6">
                <h3 className={`text-2xl font-serif tracking-wide ${isDarkRealm ? 'text-red-500' : 'text-white'}`}>
                  {isDarkRealm ? crossroadsPacts[revelationCount % 6].title : trinityRevelations[revelationCount % 6].title}
                </h3>
                <p className={`text-base leading-relaxed font-serif italic ${isDarkRealm ? 'text-red-200/80' : 'text-neutral-300'}`}>
                  {isDarkRealm ? crossroadsPacts[revelationCount % 6].text : trinityRevelations[revelationCount % 6].text}
                </p>
              </div>
              
              <p className={`text-[10px] font-bold tracking-[0.3em] uppercase animate-pulse pt-8 ${isDarkRealm ? 'text-red-900' : 'text-neutral-400'}`}>
                {isDarkRealm ? 'Toca la sangre para aceptar la condena' : 'Toca la revelación para recibir su gracia'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
