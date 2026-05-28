import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Volume2, FastForward, Sliders, Music, Flame } from 'lucide-react';
import { Track } from '../types';
import { BREAKBEAT_TRACKS } from '../data';
import { motion } from 'motion/react';

interface MusicBeatsPlayerProps {
  onEarnPoints: (points: number, reason: string) => void;
}

export default function MusicBeatsPlayer({ onEarnPoints }: MusicBeatsPlayerProps) {
  const [tracks] = useState<Track[]>(BREAKBEAT_TRACKS);
  const [selectedTrack, setSelectedTrack] = useState<Track>(BREAKBEAT_TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [bpm, setBpm] = useState<number>(BREAKBEAT_TRACKS[0].bpm);
  const [volume, setVolume] = useState<number>(0.7);
  const [synthType, setSynthType] = useState<'classic' | 'retro' | 'heavy'>('classic');
  const [practiceTime, setPracticeTime] = useState<number>(0);
  const [hasPracticedToday, setHasPracticedToday] = useState<boolean>(false);

  // Audio Context & Scheduling refs
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const nextNoteTimeRef = useRef<number>(0);
  const beatIndexRef = useRef<number>(0); // 0 to 15 (16th notes)
  const volumeNodeRef = useRef<GainNode | null>(null);

  // Tracks practice clock
  useEffect(() => {
    let watch: any;
    if (isPlaying) {
      watch = setInterval(() => {
        setPracticeTime(prev => {
          const newTime = prev + 1;
          // Every 30 seconds of active practice to breakbeats brings 10 rating points!
          if (newTime > 0 && newTime % 30 === 0) {
            onEarnPoints(10, `30 сек тренировки под бит "${selectedTrack.title}"`);
            setHasPracticedToday(true);
          }
          return newTime;
        });
      }, 1000);
    }
    return () => clearInterval(watch);
  }, [isPlaying, selectedTrack, onEarnPoints]);

  useEffect(() => {
    setBpm(selectedTrack.bpm);
  }, [selectedTrack]);

  // Handle volume changes
  useEffect(() => {
    if (volumeNodeRef.current) {
      volumeNodeRef.current.gain.value = volume;
    }
  }, [volume]);

  const initAudio = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      volumeNodeRef.current = audioCtxRef.current.createGain();
      volumeNodeRef.current.gain.value = volume;
      volumeNodeRef.current.connect(audioCtxRef.current.destination);
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
  };

  // Sound Synthesizers for Kick, Snare, Hi-hat, Bass
  const playKick = (time: number) => {
    const ctx = audioCtxRef.current;
    const dest = volumeNodeRef.current;
    if (!ctx || !dest) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(dest);

    // Deep low kick drum sound
    osc.frequency.setValueAtTime(150, time);
    osc.frequency.exponentialRampToValueAtTime(0.01, time + 0.3);

    gain.gain.setValueAtTime(1, time);
    gain.gain.exponentialRampToValueAtTime(0.01, time + 0.3);

    osc.start(time);
    osc.stop(time + 0.3);
  };

  const playSnare = (time: number) => {
    const ctx = audioCtxRef.current;
    const dest = volumeNodeRef.current;
    if (!ctx || !dest) return;

    // Snare synthesis with noise and oscillator
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(180, time);
    osc.connect(gain);
    gain.connect(dest);

    gain.gain.setValueAtTime(0.7, time);
    gain.gain.exponentialRampToValueAtTime(0.01, time + 0.15);

    osc.start(time);
    osc.stop(time + 0.15);

    // White Noise emulation for snap
    const bufferSize = ctx.sampleRate * 0.15;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'highpass';
    noiseFilter.frequency.setValueAtTime(1000, time);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.6, time);
    noiseGain.gain.exponentialRampToValueAtTime(0.01, time + 0.15);

    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(dest);

    noise.start(time);
    noise.stop(time + 0.15);
  };

  const playHiHat = (time: number) => {
    const ctx = audioCtxRef.current;
    const dest = volumeNodeRef.current;
    if (!ctx || !dest) return;

    // High frequency noise
    const bufferSize = ctx.sampleRate * 0.04;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(8000, time);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.3, time);
    gain.gain.exponentialRampToValueAtTime(0.01, time + 0.04);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(dest);

    noise.start(time);
    noise.stop(time + 0.04);
  };

  const playSynthNote = (time: number, freq: number, duration: number) => {
    const ctx = audioCtxRef.current;
    const dest = volumeNodeRef.current;
    if (!ctx || !dest) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = synthType === 'classic' ? 'sawtooth' : synthType === 'heavy' ? 'sawtooth' : 'square';
    
    // Low bass hip-hop pluck or high-energy break synth
    osc.frequency.setValueAtTime(freq, time);
    if (synthType === 'heavy') {
      // Slashing glide frequency
      osc.frequency.exponentialRampToValueAtTime(freq * 0.5, time + duration);
    }
    
    osc.connect(gain);
    
    // Slap filter to sound electric & groovy
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1200, time);
    filter.frequency.exponentialRampToValueAtTime(300, time + duration);
    
    gain.connect(filter);
    filter.connect(dest);

    gain.gain.setValueAtTime(0.4, time);
    gain.gain.exponentialRampToValueAtTime(0.01, time + duration);

    osc.start(time);
    osc.stop(time + duration);
  };

  // Standard classic B-boy funky breakbeat pattern:
  // beatIndex is from 0 to 15 (16th notes loop)
  const scheduleNextBeat = () => {
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    // Standard BPM calculations
    const secondsPerBeat = 60.0 / bpm;
    const stepTime = secondsPerBeat / 4.0; // 16th notes

    const currentStep = beatIndexRef.current;
    const time = nextNoteTimeRef.current;

    // --- DRUMS SCHEDULER ---
    // Kick on: 0, 4, 8, 11, 14
    if (currentStep === 0 || currentStep === 8 || currentStep === 11 || currentStep === 14) {
      playKick(time);
    }
    
    // Snare on: 4, 12, (also a fast ghost snare on 15 to make it swing!)
    if (currentStep === 4 || currentStep === 12) {
      playSnare(time);
    } else if (currentStep === 15 && Math.random() > 0.4) {
      playSnare(time); // swing ghost snare
    }

    // Hi-hats: Tick on eighth notes (0, 2, 4, 6, 8, 10, 12, 14)
    // Extra crisp ticks on odd sixteenth notes for high-energy sessions
    if (currentStep % 2 === 0) {
      playHiHat(time);
    } else if (currentStep % 4 === 1 && Math.random() > 0.3) {
      playHiHat(time);
    }

    // --- MELODY SYNTH SCHEDULER (Funky Break Hip-Hop riff) ---
    // Funky bassline and pluck riff
    const baseFreq = 98; // G2 note
    
    const scale = [
      baseFreq,        // Step 0
      baseFreq * 1.25, // Step 3
      baseFreq * 1.5,  // Step 6
      baseFreq * 1.33, // Step 8
      baseFreq * 1.2,  // Step 11
      baseFreq * 1.88, // Step 13
    ];

    if (currentStep === 0) {
      playSynthNote(time, scale[0], 0.15);
    } else if (currentStep === 3) {
      playSynthNote(time, scale[1] * (synthType === 'heavy' ? 2 : 1), 0.12);
    } else if (currentStep === 6) {
      playSynthNote(time, scale[2], 0.1);
    } else if (currentStep === 8) {
      playSynthNote(time, scale[3], 0.18);
    } else if (currentStep === 11) {
      playSynthNote(time, scale[4], 0.1);
    } else if (currentStep === 13) {
      playSynthNote(time, scale[5], 0.2);
    }

    // Advance scheduling
    nextNoteTimeRef.current += stepTime;
    beatIndexRef.current = (beatIndexRef.current + 1) % 16;
  };

  const scheduleLoop = () => {
    const ctx = audioCtxRef.current;
    if (!ctx) return;
    
    // Schedule notes within 100ms look-ahead window
    while (nextNoteTimeRef.current < ctx.currentTime + 0.1) {
      scheduleNextBeat();
    }
    
    timerRef.current = requestAnimationFrame(scheduleLoop);
  };

  const handlePlayPause = () => {
    initAudio();
    if (isPlaying) {
      if (timerRef.current) {
        cancelAnimationFrame(timerRef.current);
        timerRef.current = null;
      }
      setIsPlaying(false);
    } else {
      nextNoteTimeRef.current = audioCtxRef.current!.currentTime + 0.05;
      beatIndexRef.current = 0;
      setIsPlaying(true);
      scheduleLoop();
    }
  };

  const stopAudio = () => {
    if (timerRef.current) {
      cancelAnimationFrame(timerRef.current);
      timerRef.current = null;
    }
    setIsPlaying(false);
  };

  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, []);

  const formatTime = (secs: number) => {
    const minutes = Math.floor(secs / 60);
    const seconds = secs % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  return (
    <div id="music-player-card" className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl p-6">
      <div className="flex flex-col md:flex-row gap-8 items-center justify-between">
        
        {/* Left Side: Dynamic Spinning Record Vinyl Panel */}
        <div className="flex flex-col items-center select-none">
          <div className="relative w-52 h-52 flex items-center justify-center">
            {/* Spinning Neon Aura around vinyl */}
            <div className={`absolute inset-0 rounded-full bg-gradient-to-tr from-lime-500/20 to-blue-500/10 blur-xl ${isPlaying ? 'animate-pulse' : ''}`} />
            
            {/* Inner rotating plate */}
            <motion.div
              animate={isPlaying ? { rotate: 360 } : {}}
              transition={{
                repeat: Infinity,
                duration: Math.max(0.5, 60 / bpm * 4), // Speed matches BPM
                ease: 'linear',
              }}
              className="relative w-48 h-48 bg-black rounded-full border-4 border-slate-950 flex items-center justify-center shadow-2xl cursor-pointer"
              onClick={handlePlayPause}
            >
              {/* Grooves on vinyl */}
              <div className="absolute w-40 h-40 rounded-full border border-slate-900 opacity-60" />
              <div className="absolute w-32 h-32 rounded-full border border-slate-900 opacity-40" />
              <div className="absolute w-24 h-24 rounded-full border border-slate-900 opacity-20" />
              
              {/* Center Retro Sticker */}
              <div className="w-16 h-16 rounded-full bg-lime-500 flex flex-col items-center justify-center text-slate-950 p-2 border-2 border-slate-900 relative">
                <Music className="w-6 h-6 stroke-[2.5]" />
                <span className="text-[8px] font-bold tracking-widest font-mono mt-1">BOOMBOX</span>
                {/* Center hole */}
                <div className="absolute w-3 h-3 rounded-full bg-slate-950 border border-lime-300" />
              </div>
            </motion.div>
          </div>

          <div className="mt-4 text-center">
            <h3 className="text-lime-400 font-mono font-bold text-lg tracking-wider">{selectedTrack.title}</h3>
            <p className="text-slate-400 text-xs font-mono mt-1">{selectedTrack.category} / {bpm} BPM</p>
          </div>
        </div>

        {/* Right Side: Player Controls and Synthesizer Settings */}
        <div className="flex-1 w-full space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Synth Engine Type Selector */}
            <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800">
              <label className="text-slate-400 text-xs font-mono block mb-2">🎹 ТИП СИНТЕЗАТОРА</label>
              <div className="grid grid-cols-3 gap-2">
                {(['classic', 'retro', 'heavy'] as const).map(type => (
                  <button
                    key={type}
                    onClick={() => setSynthType(type)}
                    className={`py-1.5 px-2 rounded-lg text-xs font-mono uppercase transition-all ${
                      synthType === type
                        ? 'bg-lime-500 text-slate-950 font-bold'
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                    }`}
                  >
                    {type === 'classic' ? 'Басс' : type === 'retro' ? 'Олд' : 'Хард'}
                  </button>
                ))}
              </div>
            </div>

            {/* Simulated Live Practice Session Tracker */}
            <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <span className="text-slate-400 text-xs font-mono">⏱️ ОЧКИ ТРЕНИРОВКИ</span>
                {hasPracticedToday && (
                  <span className="bg-lime-950 text-lime-400 border border-lime-500/30 text-[9px] font-bold uppercase py-0.5 px-2 rounded-full flex items-center gap-1 font-mono">
                    <Flame className="w-3 h-3" /> бодрый
                  </span>
                )}
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-white font-mono">{formatTime(practiceTime)}</span>
                <span className="text-slate-400 text-xs">сессия</span>
              </div>
              <p className="text-slate-500 text-[10px] leading-tight mt-1">
                Каждые 30 секунд усердных тренировок под наш синтезатор дают тебе **+10 очков рейтинга**!
              </p>
            </div>
            
          </div>

          {/* Core Speed (BPM Slider) - SUPER CRITICAL FOR POWER MOVE */}
          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 space-y-3">
            <div className="flex justify-between items-center text-sm font-mono">
              <span className="text-slate-400 flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-lime-400" />
                СКОРОСТЬ ОБУЧЕНИЯ (TEMPO)
              </span>
              <span className="text-lime-400 font-bold">{bpm} BPM</span>
            </div>
            
            <input
              type="range"
              min="80"
              max="150"
              value={bpm}
              onChange={(e) => setBpm(parseInt(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-lime-400"
            />
            
            <div className="flex justify-between text-[10px] font-mono text-slate-500">
              <span>🐢 Медленно (Отработка заходов)</span>
              <span>⚡ Средне</span>
              <span>🔥 Дикий Разнос (Баттл)</span>
            </div>
          </div>

          {/* Main Play, volume and Track Selection grid */}
          <div className="flex flex-wrap items-center gap-4">
            
            {/* Play Button */}
            <button
              id="synthesizer-play-btn"
              onClick={handlePlayPause}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all transform tracking-wide ${
                isPlaying
                  ? 'bg-rose-500 hover:bg-rose-600 text-white'
                  : 'bg-lime-500 hover:bg-lime-600 text-slate-950'
              }`}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-5 h-5 fill-current" /> Пауза
                </>
              ) : (
                <>
                  <Play className="w-5 h-5 fill-current" /> Запустить Бит
                </>
              )}
            </button>

            {/* Quick Reset BPM */}
            <button
              onClick={() => {
                setBpm(selectedTrack.bpm);
              }}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 p-3 rounded-xl transition-all"
              title="Сбросить темп к оригиналу"
            >
              <RotateCcw className="w-5 h-5" />
            </button>

            {/* Volume controller */}
            <div className="flex items-center gap-2 bg-slate-950/50 px-3 py-2 rounded-xl border border-slate-800">
              <Volume2 className="w-4 h-4 text-slate-400" />
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="w-20 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-slate-400"
              />
            </div>

          </div>

          {/* Dynamic Playlist Tracks */}
          <div className="space-y-2">
            <span className="text-slate-400 text-xs font-mono uppercase block">📻 ВЫБОР РИТМА ДЛЯ ТРЕНИРОВКИ</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {tracks.map(track => (
                <button
                  key={track.id}
                  onClick={() => {
                    setSelectedTrack(track);
                    // If playing, restart the scheduling interval smoothly
                    if (isPlaying) {
                      initAudio();
                      nextNoteTimeRef.current = audioCtxRef.current!.currentTime + 0.05;
                      beatIndexRef.current = 0;
                    }
                  }}
                  className={`flex justify-between items-center p-2.5 rounded-xl border text-left text-xs font-mono transition-all ${
                    selectedTrack.id === track.id
                      ? 'bg-lime-950/40 border-lime-500 text-lime-400 font-bold'
                      : 'bg-slate-950/20 border-slate-800/80 text-slate-300 hover:bg-slate-800/40'
                  }`}
                >
                  <span className="truncate">{track.title}</span>
                  <div className="flex items-center gap-1.5 shrink-0 opacity-80">
                    <span className="bg-slate-800 py-0.5 px-2 rounded-md">{track.bpm} BPM</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
          
        </div>

      </div>
    </div>
  );
}
