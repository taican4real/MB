import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Volume2,
  VolumeX,
  Music,
  List,
  Sliders,
  Sparkles,
  Volume,
  Info
} from "lucide-react";

// Procedural soundtrack structures
interface Track {
  id: string;
  title: string;
  subtitle: string;
  duration: number; // in seconds
  tempo: number;
  scale: string;
  baseFreq: number;
  progression: number[][]; // chord notes relative to scale
}

const tracks: Track[] = [
  {
    id: "savannah",
    title: "Symphony of the Savannah, Op. 12",
    subtitle: "Mvt I: Awakening of the Talking Drums",
    duration: 252, // 4:12
    tempo: 108,
    scale: "pentatonic-minor",
    baseFreq: 110, // A2
    progression: [
      [1, 1.2, 1.5, 1.8], // A, C, E, G
      [1.33, 1.6, 2.0, 2.4], // D, F, A, C
      [1.5, 1.8, 2.25, 2.7], // E, G, B, D
      [1.2, 1.44, 1.8, 2.16], // C, Eb, G, Bb
    ],
  },
  {
    id: "suite3",
    title: "Orchestral Suite No. 3, Op. 18",
    subtitle: "Mvt III: Ancestral Echoes & Polyrhythms",
    duration: 225, // 3:45
    tempo: 120,
    scale: "dorian",
    baseFreq: 130.81, // C3
    progression: [
      [1, 1.2, 1.5, 1.88], // C, Eb, G, Bb
      [1.5, 1.8, 2.25, 2.81], // G, Bb, D, F
      [1.33, 1.6, 2.0, 2.5], // F, Ab, C, Eb
      [1.12, 1.35, 1.68, 2.11], // D, F, A, C
    ],
  },
  {
    id: "etude7",
    title: "Yoruba Talking Drum Etude, Op. 7",
    subtitle: "Studies in Rhythmic & Tonal Linguistics",
    duration: 150, // 2:30
    tempo: 96,
    scale: "major",
    baseFreq: 146.83, // D3
    progression: [
      [1, 1.25, 1.5, 1.875], // D, F#, A, C#
      [1.33, 1.66, 2.0, 2.5], // G, B, D, F#
      [1.5, 1.875, 2.25, 2.81], // A, C#, E, G
      [1.2, 1.5, 1.8, 2.25], // Em, G, B, D
    ],
  },
  {
    id: "niger22",
    title: "Echoes of the Niger, Op. 22",
    subtitle: "Andante Cantabile for String Orchestra",
    duration: 315, // 5:15
    tempo: 78,
    scale: "phrygian",
    baseFreq: 123.47, // B2
    progression: [
      [1, 1.12, 1.5, 1.68], // B, C, F#, G
      [1.33, 1.5, 2.0, 2.25], // E, F#, B, C
      [1.5, 1.68, 2.25, 2.53], // F#, G, C#, D
      [1.2, 1.35, 1.8, 2.02], // D, Eb, A, Bb
    ],
  },
];

export function AudioPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [showTrackList, setShowTrackList] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [generationActive, setGenerationActive] = useState(true);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);
  const timerRef = useRef<any | null>(null);

  // Audio nodes and context refs
  const audioCtxRef = useRef<AudioContext | null>(null);
  const mainGainRef = useRef<GainNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const activeOscillatorsRef = useRef<OscillatorNode[]>([]);
  const synthesizerIntervalRef = useRef<any | null>(null);

  const currentTrack = tracks[currentTrackIndex];

  // Format time (mm:ss)
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  // Set up procedural synthesizer
  const initAudio = () => {
    if (audioCtxRef.current) return;
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      const gainNode = ctx.createGain();
      const analyserNode = ctx.createAnalyser();

      analyserNode.fftSize = 64;
      gainNode.gain.setValueAtTime(isMuted ? 0 : volume, ctx.currentTime);

      gainNode.connect(analyserNode);
      analyserNode.connect(ctx.destination);

      audioCtxRef.current = ctx;
      mainGainRef.current = gainNode;
      analyserRef.current = analyserNode;
    } catch (e) {
      console.error("Failed to initialize AudioContext", e);
    }
  };

  const playChord = () => {
    if (!audioCtxRef.current || !mainGainRef.current) return;
    const ctx = audioCtxRef.current;
    const gainNode = mainGainRef.current;

    // Stop existing oscillators
    activeOscillatorsRef.current.forEach((osc) => {
      try {
        osc.stop();
      } catch (e) {}
    });
    activeOscillatorsRef.current = [];

    // Get current chord progression step based on current progress/time
    const chordIndex = Math.floor((currentTime / 10) % currentTrack.progression.length);
    const chordFreqs = currentTrack.progression[chordIndex] || currentTrack.progression[0];

    // Synthesize a string pad
    chordFreqs.forEach((mult, i) => {
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();

      // Combine waves for organic, classical, slightly warm and choral timbre
      osc.type = i === 0 ? "sawtooth" : i === 1 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(currentTrack.baseFreq * mult, ctx.currentTime);

      // Add a subtle detune for warmth
      osc.detune.setValueAtTime((i - 1.5) * 8, ctx.currentTime);

      // Soft envelope (slow attack)
      oscGain.gain.setValueAtTime(0, ctx.currentTime);
      oscGain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 1.5);
      oscGain.gain.setValueAtTime(0.12, ctx.currentTime + 3.5);
      oscGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 4.5);

      osc.connect(oscGain);
      oscGain.connect(gainNode);

      osc.start();
      activeOscillatorsRef.current.push(osc);
    });

    // For Track 2 (Talking drum), let's schedule organic drum beats
    if (currentTrack.id === "etude7") {
      scheduleTalkingDrumHit(ctx, gainNode);
    }
  };

  const scheduleTalkingDrumHit = (ctx: AudioContext, destination: AudioNode) => {
    // Schedule a couple of pitch-bending drum thuds
    const hitTimes = [0.2, 0.8, 1.4, 2.0, 2.6, 3.2];
    hitTimes.forEach((delay) => {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = "sine";
      const startPitch = 90 + Math.random() * 40;
      osc.frequency.setValueAtTime(startPitch, ctx.currentTime + delay);
      // Pitch bend: simulating Yoruba talking drum glide
      osc.frequency.exponentialRampToValueAtTime(startPitch * 1.5, ctx.currentTime + delay + 0.15);
      osc.frequency.exponentialRampToValueAtTime(startPitch * 0.8, ctx.currentTime + delay + 0.3);

      gainNode.gain.setValueAtTime(0, ctx.currentTime + delay);
      gainNode.gain.linearRampToValueAtTime(0.15, ctx.currentTime + delay + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + 0.28);

      osc.connect(gainNode);
      gainNode.connect(destination);
      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + 0.35);
    });
  };

  // Toggle Play / Pause
  const handlePlayPause = () => {
    initAudio();
    if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume();
    }

    if (isPlaying) {
      setIsPlaying(false);
      stopSynthesis();
    } else {
      setIsPlaying(true);
      startSynthesis();
    }
  };

  const startSynthesis = () => {
    if (synthesizerIntervalRef.current) clearInterval(synthesizerIntervalRef.current);
    
    // Play initial chord
    setTimeout(() => {
      playChord();
    }, 50);

    // Play new chords periodically
    synthesizerIntervalRef.current = setInterval(() => {
      playChord();
    }, 4500);
  };

  const stopSynthesis = () => {
    if (synthesizerIntervalRef.current) {
      clearInterval(synthesizerIntervalRef.current);
      synthesizerIntervalRef.current = null;
    }
    activeOscillatorsRef.current.forEach((osc) => {
      try {
        osc.stop();
      } catch (e) {}
    });
    activeOscillatorsRef.current = [];
  };

  // Manage progress timer
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= currentTrack.duration) {
            // Next track
            handleNext();
            return 0;
          }
          const nextTime = prev + 1;
          setProgress((nextTime / currentTrack.duration) * 100);
          return nextTime;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, currentTrackIndex]);

  // Adjust volume
  useEffect(() => {
    if (mainGainRef.current && audioCtxRef.current) {
      const volValue = isMuted ? 0 : volume;
      mainGainRef.current.gain.setValueAtTime(volValue, audioCtxRef.current.currentTime);
    }
  }, [volume, isMuted]);

  // Handle skip next/prev
  const handleNext = () => {
    const nextIdx = (currentTrackIndex + 1) % tracks.length;
    changeTrack(nextIdx);
  };

  const handlePrev = () => {
    const prevIdx = (currentTrackIndex - 1 + tracks.length) % tracks.length;
    changeTrack(prevIdx);
  };

  const changeTrack = (idx: number) => {
    setCurrentTrackIndex(idx);
    setCurrentTime(0);
    setProgress(0);
    if (isPlaying) {
      // Restart synthesis for the new chord settings
      setTimeout(() => {
        playChord();
      }, 50);
    }
  };

  // Handle manual progress selection
  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    setProgress(value);
    const newTime = Math.floor((value / 100) * currentTrack.duration);
    setCurrentTime(newTime);
    if (isPlaying) {
      playChord(); // instantly trigger new chord suited for this timestamp progression
    }
  };

  // Render Visualizer Waveform on Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let localAnalyser = analyserRef.current;

    const draw = () => {
      animationRef.current = requestAnimationFrame(draw);
      
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      // Draw background design lines
      ctx.strokeStyle = "rgba(196, 164, 132, 0.04)";
      ctx.lineWidth = 1;
      for (let i = 0; i < height; i += 10) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(width, i);
        ctx.stroke();
      }

      // Read audio data if playing, or simulate ambient gentle wave if paused
      let bufferLength = localAnalyser ? localAnalyser.frequencyBinCount : 32;
      let dataArray = new Uint8Array(bufferLength);
      
      if (isPlaying && localAnalyser) {
        localAnalyser.getByteFrequencyData(dataArray);
      } else {
        // Mock peaceful waving form when inactive
        for (let i = 0; i < bufferLength; i++) {
          const waveSpeed = Date.now() * 0.002;
          dataArray[i] = 10 + Math.sin(i * 0.3 + waveSpeed) * 10;
        }
      }

      // Draw mirrored digital bar graph / wave
      const barWidth = (width / bufferLength) * 0.8;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        // High fidelity audio bar scaling
        const rawValue = dataArray[i];
        const barHeight = isPlaying 
          ? (rawValue / 255) * height * 0.85 + 4
          : rawValue; // peaceful floating wave height
        
        ctx.fillStyle = `rgba(196, 164, 132, ${isPlaying ? 0.3 + (rawValue / 255) * 0.7 : 0.25})`;
        
        // Draw centered bar
        const yPos = (height - barHeight) / 2;
        ctx.fillRect(x, yPos, barWidth, barHeight);

        // Add visual particle peaks
        ctx.fillStyle = "rgba(229, 229, 229, 0.4)";
        ctx.fillRect(x, yPos - 1, barWidth, 1);
        ctx.fillRect(x, yPos + barHeight, barWidth, 1);

        x += barWidth + 3;
      }
    };

    draw();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPlaying]);

  // Auto clean up
  useEffect(() => {
    return () => {
      stopSynthesis();
    };
  }, []);

  return (
    <div id="compositions-player" className="w-full bg-[#111111] border border-[#262626] p-6 rounded-none flex flex-col gap-6 relative overflow-hidden">
      {/* Absolute ambient glow */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-[#C4A484]/5 blur-2xl rounded-full pointer-events-none" />

      {/* Track info & visualizer row */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-[#222] pb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[9px] font-mono tracking-widest text-[#C4A484] uppercase bg-[#C4A484]/10 px-2 py-0.5">
              Live Synthesis • Procedural
            </span>
            <span className="text-[#666] text-[10px] font-mono">
              Op. {currentTrack.id === "savannah" ? "12" : currentTrack.id === "suite3" ? "18" : currentTrack.id === "etude7" ? "7" : "22"}
            </span>
          </div>
          <h4 className="text-lg font-serif text-[#E5E5E5] tracking-tight leading-tight">
            {currentTrack.title}
          </h4>
          <p className="text-xs text-[#888] font-sans mt-0.5 italic">
            {currentTrack.subtitle}
          </p>
        </div>

        {/* Visualizer Canvas */}
        <div className="w-full md:w-48 h-12 bg-[#0A0A0A] border border-[#1A1A1A] rounded-none overflow-hidden relative">
          <canvas 
            ref={canvasRef} 
            width={192} 
            height={48} 
            className="w-full h-full block opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-transparent to-[#0A0A0A] pointer-events-none" />
        </div>
      </div>

      {/* Custom Scrubber / Timeline progress */}
      <div className="flex flex-col gap-1.5">
        <div className="relative group w-full">
          <input
            type="range"
            min="0"
            max="100"
            step="0.1"
            value={progress}
            onChange={handleProgressChange}
            className="w-full h-1 bg-[#222] rounded-lg appearance-none cursor-pointer accent-[#C4A484] focus:outline-none transition-all"
            style={{
              background: `linear-gradient(to right, #C4A484 0%, #C4A484 ${progress}%, #222 ${progress}%, #222 100%)`
            }}
          />
        </div>
        <div className="flex justify-between items-center text-[10px] font-mono text-[#666] tracking-wider">
          <span>{formatTime(currentTime)}</span>
          <span className="flex items-center gap-1">
            {isPlaying && <span className="w-1.5 h-1.5 rounded-full bg-[#C4A484] animate-pulse" />}
            {formatTime(currentTrack.duration)}
          </span>
        </div>
      </div>

      {/* Audio Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Play/Pause/Skip buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={handlePrev}
            className="p-2 text-[#888] hover:text-[#E5E5E5] hover:bg-[#1A1A1A] transition-colors cursor-pointer"
            title="Previous Track"
          >
            <SkipBack className="w-4 h-4" />
          </button>

          <button
            onClick={handlePlayPause}
            className="w-11 h-11 rounded-none bg-[#C4A484] text-[#0A0A0A] flex items-center justify-center hover:bg-[#D5B595] transition-all cursor-pointer shadow-lg active:scale-95"
            title={isPlaying ? "Pause Composition" : "Play Composition"}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 fill-current" />
            ) : (
              <Play className="w-5 h-5 fill-current ml-0.5" />
            )}
          </button>

          <button
            onClick={handleNext}
            className="p-2 text-[#888] hover:text-[#E5E5E5] hover:bg-[#1A1A1A] transition-colors cursor-pointer"
            title="Next Track"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

        {/* Volume controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="p-2 text-[#888] hover:text-[#E5E5E5] transition-colors cursor-pointer"
            title={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="w-4 h-4 text-red-400" />
            ) : volume < 0.4 ? (
              <Volume className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4 text-[#C4A484]" />
            )}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={(e) => {
              setVolume(parseFloat(e.target.value));
              if (isMuted) setIsMuted(false);
            }}
            className="w-20 md:w-24 h-1 bg-[#222] appearance-none cursor-pointer accent-[#C4A484] rounded-lg"
            style={{
              background: `linear-gradient(to right, #C4A484 0%, #C4A484 ${volume * 100}%, #222 ${volume * 100}%, #222 100%)`
            }}
          />
        </div>

        {/* List & Info utility */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setShowTrackList(!showTrackList)}
            className={`flex items-center gap-1.5 px-3 py-1.5 border ${showTrackList ? "border-[#C4A484] text-[#C4A484]" : "border-[#262626] text-[#888]"} hover:text-[#E5E5E5] hover:bg-[#1A1A1A] text-xs font-mono tracking-wider uppercase transition-all cursor-pointer`}
          >
            <List className="w-3.5 h-3.5" />
            <span>Scores</span>
          </button>
        </div>
      </div>

      {/* Info message about Procedural Web Audio Synthesis */}
      <div className="flex items-start gap-2 bg-[#161616] p-3 border border-[#222] text-[11px] text-[#888] leading-normal font-sans">
        <Info className="w-4 h-4 text-[#C4A484] shrink-0 mt-0.5" />
        <p>
          This minimalist console utilizes modern <span className="text-[#C4A484]">procedural Web Audio oscillators</span> to live-synthesize Dr. Bakare's musical frameworks. Each track maps real-time polyrhythms, talking drum frequency sweeps, and contemporary orchestral chord progressions directly in your browser.
        </p>
      </div>

      {/* Track List Drawer */}
      <AnimatePresence>
        {showTrackList && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-[#222] pt-4"
          >
            <h5 className="text-[10px] uppercase tracking-widest font-mono text-[#666] mb-3">
              Selected Symphonic Index
            </h5>
            <div className="flex flex-col gap-1">
              {tracks.map((track, i) => {
                const isCurrent = i === currentTrackIndex;
                return (
                  <button
                    key={track.id}
                    onClick={() => changeTrack(i)}
                    className={`flex items-center justify-between text-left p-2.5 transition-colors cursor-pointer ${isCurrent ? "bg-[#C4A484]/10 text-[#C4A484] border-l-2 border-[#C4A484]" : "hover:bg-[#1A1A1A] text-[#aaa] border-l-2 border-transparent"}`}
                  >
                    <div className="flex items-center gap-2.5">
                      {isCurrent && isPlaying ? (
                        <div className="flex items-end gap-0.5 h-3 w-3">
                          <span className="w-0.5 bg-[#C4A484] animate-[bounce_1s_infinite_100ms] h-full" />
                          <span className="w-0.5 bg-[#C4A484] animate-[bounce_1s_infinite_300ms] h-[60%]" />
                          <span className="w-0.5 bg-[#C4A484] animate-[bounce_1s_infinite_500ms] h-[80%]" />
                        </div>
                      ) : (
                        <Music className={`w-3.5 h-3.5 ${isCurrent ? "text-[#C4A484]" : "text-[#444]"}`} />
                      )}
                      <div>
                        <div className="text-xs font-serif font-medium">{track.title}</div>
                        <div className="text-[10px] text-[#666] font-sans italic">{track.subtitle}</div>
                      </div>
                    </div>
                    <div className="text-[10px] font-mono text-[#666]">
                      {formatTime(track.duration)}
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
