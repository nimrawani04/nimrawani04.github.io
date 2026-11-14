import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Music, Disc3, ListMusic } from "lucide-react";

export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number; // in seconds
  coverColor: string;
  accentColor: string;
  genre: string;
  tempo: number; // BPM
  scale: number[]; // frequencies
}

export const TRACKS: Track[] = [
  {
    id: "blinding-lights",
    title: "Blinding Lights",
    artist: "The Weeknd",
    album: "After Hours",
    duration: 200,
    coverColor: "from-red-600 via-rose-700 to-amber-900",
    accentColor: "#f43f5e",
    genre: "Synthwave / Pop",
    tempo: 171,
    scale: [349.23, 392.0, 440.0, 523.25, 587.33, 698.46], // F, G, A, C, D, F
  },
  {
    id: "starboy",
    title: "Starboy",
    artist: "The Weeknd ft. Daft Punk",
    album: "Starboy",
    duration: 230,
    coverColor: "from-blue-700 via-indigo-900 to-amber-500",
    accentColor: "#3b82f6",
    genre: "Electro R&B",
    tempo: 93,
    scale: [261.63, 293.66, 329.63, 349.23, 392.0, 440.0], // C, D, E, F, G, A
  },
  {
    id: "7-rings",
    title: "7 rings",
    artist: "Ariana Grande",
    album: "thank u, next",
    duration: 178,
    coverColor: "from-pink-500 via-fuchsia-700 to-rose-900",
    accentColor: "#ec4899",
    genre: "Trap Pop",
    tempo: 140,
    scale: [293.66, 329.63, 369.99, 440.0, 493.88, 587.33], // D, E, F#, A, B, D
  },
  {
    id: "positions",
    title: "positions",
    artist: "Ariana Grande",
    album: "Positions",
    duration: 172,
    coverColor: "from-emerald-600 via-teal-800 to-pink-900",
    accentColor: "#10b981",
    genre: "R&B / Pop",
    tempo: 72,
    scale: [261.63, 329.63, 392.0, 440.0, 523.25, 659.25], // C, E, G, A, C, E
  },
  {
    id: "sicko-mode",
    title: "SICKO MODE",
    artist: "Travis Scott",
    album: "ASTROWORLD",
    duration: 312,
    coverColor: "from-amber-600 via-orange-800 to-yellow-500",
    accentColor: "#f59e0b",
    genre: "Psychedelic Trap",
    tempo: 155,
    scale: [174.61, 196.0, 220.0, 261.63, 293.66, 349.23], // F, G, A, C, D, F
  },
  {
    id: "goosebumps",
    title: "goosebumps",
    artist: "Travis Scott ft. Kendrick Lamar",
    album: "Birds in the Trap Sing McKnight",
    duration: 243,
    coverColor: "from-violet-800 via-purple-950 to-pink-800",
    accentColor: "#8b5cf6",
    genre: "Dark Trap",
    tempo: 130,
    scale: [146.83, 164.81, 174.61, 220.0, 261.63, 293.66], // D, E, F, A, C, D
  },
];

interface MacMusicPlayerProps {
  onClose?: () => void;
}

export const MacMusicPlayer: React.FC<MacMusicPlayerProps> = ({ onClose }) => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [activeTab, setActiveTab] = useState<"playlist" | "now-playing">("playlist");

  const currentTrack = TRACKS[currentTrackIndex];
  const audioCtxRef = useRef<AudioContext | null>(null);
  const loopTimeoutRef = useRef<number | null>(null);
  const timerIntervalRef = useRef<number | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);

  // Sound Engine Setup
  const getAudioContext = () => {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        audioCtxRef.current = new AudioCtx();
        const masterGain = audioCtxRef.current.createGain();
        masterGain.gain.setValueAtTime(isMuted ? 0 : volume, audioCtxRef.current.currentTime);
        masterGain.connect(audioCtxRef.current.destination);
        masterGainRef.current = masterGain;
      }
    }
    if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  };

  // Update volume
  useEffect(() => {
    if (masterGainRef.current && audioCtxRef.current) {
      const effectiveVol = isMuted ? 0 : volume;
      masterGainRef.current.gain.setTargetAtTime(effectiveVol, audioCtxRef.current.currentTime, 0.05);
    }
  }, [volume, isMuted]);

  // Synthesis engine: Plays rhythmic drums, bassline, and melody chords
  const startSongLoop = (track: Track) => {
    const ctx = getAudioContext();
    if (!ctx || !masterGainRef.current) return;

    const beatDuration = 60 / track.tempo;
    const barDuration = beatDuration * 4;

    const playBar = () => {
      if (!ctx || ctx.state === "closed") return;
      const now = ctx.currentTime;
      const targetGain = masterGainRef.current;
      if (!targetGain) return;

      // 1. Kick Drum (beats 0 and 2)
      [0, 2].forEach((b) => {
        const kickTime = now + b * beatDuration;
        const kickOsc = ctx.createOscillator();
        const kickGain = ctx.createGain();

        kickOsc.type = "sine";
        kickOsc.frequency.setValueAtTime(140, kickTime);
        kickOsc.frequency.exponentialRampToValueAtTime(35, kickTime + 0.12);

        kickGain.gain.setValueAtTime(0.7, kickTime);
        kickGain.gain.exponentialRampToValueAtTime(0.001, kickTime + 0.15);

        kickOsc.connect(kickGain);
        kickGain.connect(targetGain);
        kickOsc.start(kickTime);
        kickOsc.stop(kickTime + 0.16);
      });

      // 2. Snare / Clap (beats 1 and 3)
      [1, 3].forEach((b) => {
        const snareTime = now + b * beatDuration;
        const snareOsc = ctx.createOscillator();
        const snareGain = ctx.createGain();

        snareOsc.type = "triangle";
        snareOsc.frequency.setValueAtTime(240, snareTime);
        snareOsc.frequency.exponentialRampToValueAtTime(80, snareTime + 0.1);

        snareGain.gain.setValueAtTime(0.35, snareTime);
        snareGain.gain.exponentialRampToValueAtTime(0.001, snareTime + 0.12);

        snareOsc.connect(snareGain);
        snareGain.connect(targetGain);
        snareOsc.start(snareTime);
        snareOsc.stop(snareTime + 0.14);
      });

      // 3. Hi-Hat ticks (every half beat)
      for (let i = 0; i < 8; i++) {
        const hatTime = now + i * (beatDuration / 2);
        const hatOsc = ctx.createOscillator();
        const hatGain = ctx.createGain();

        hatOsc.type = "square";
        hatOsc.frequency.setValueAtTime(6000 + (i % 2) * 1000, hatTime);

        hatGain.gain.setValueAtTime(0.08, hatTime);
        hatGain.gain.exponentialRampToValueAtTime(0.0001, hatTime + 0.04);

        hatOsc.connect(hatGain);
        hatGain.connect(targetGain);
        hatOsc.start(hatTime);
        hatOsc.stop(hatTime + 0.05);
      }

      // 4. Bassline (Root notes)
      const rootFreq = track.scale[0] / 2;
      [0, 1.5, 2, 3.5].forEach((b, idx) => {
        const bassTime = now + b * beatDuration;
        const bassOsc = ctx.createOscillator();
        const bassGain = ctx.createGain();

        const note = idx % 2 === 0 ? rootFreq : (track.scale[1] || rootFreq) / 2;
        bassOsc.type = "sawtooth";
        bassOsc.frequency.setValueAtTime(note, bassTime);

        bassGain.gain.setValueAtTime(0.25, bassTime);
        bassGain.gain.exponentialRampToValueAtTime(0.01, bassTime + beatDuration * 0.45);

        bassOsc.connect(bassGain);
        bassGain.connect(targetGain);
        bassOsc.start(bassTime);
        bassOsc.stop(bassTime + beatDuration * 0.48);
      });

      // 5. Catchy Melodic Lead Synth
      const melodySteps = [
        { beat: 0, noteIdx: 2 },
        { beat: 0.5, noteIdx: 3 },
        { beat: 1, noteIdx: 4 },
        { beat: 1.5, noteIdx: 3 },
        { beat: 2, noteIdx: 2 },
        { beat: 2.75, noteIdx: 1 },
        { beat: 3.25, noteIdx: 4 },
      ];

      melodySteps.forEach(({ beat, noteIdx }) => {
        const leadTime = now + beat * beatDuration;
        const leadOsc = ctx.createOscillator();
        const leadGain = ctx.createGain();

        const freq = track.scale[noteIdx % track.scale.length];
        leadOsc.type = "triangle";
        leadOsc.frequency.setValueAtTime(freq, leadTime);

        leadGain.gain.setValueAtTime(0.001, leadTime);
        leadGain.gain.linearRampToValueAtTime(0.3, leadTime + 0.03);
        leadGain.gain.exponentialRampToValueAtTime(0.001, leadTime + beatDuration * 0.4);

        leadOsc.connect(leadGain);
        leadGain.connect(targetGain);
        leadOsc.start(leadTime);
        leadOsc.stop(leadTime + beatDuration * 0.45);
      });

      loopTimeoutRef.current = window.setTimeout(playBar, barDuration * 1000);
    };

    playBar();
  };

  const stopAudio = () => {
    if (loopTimeoutRef.current) {
      clearTimeout(loopTimeoutRef.current);
      loopTimeoutRef.current = null;
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopAudio();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      startSongLoop(currentTrack);
    }
  };

  const selectAndPlayTrack = (index: number) => {
    stopAudio();
    setCurrentTrackIndex(index);
    setCurrentTime(0);
    setIsPlaying(true);
    // slight delay to allow state update
    setTimeout(() => {
      startSongLoop(TRACKS[index]);
    }, 50);
  };

  const handleNext = () => {
    stopAudio();
    const nextIdx = (currentTrackIndex + 1) % TRACKS.length;
    setCurrentTrackIndex(nextIdx);
    setCurrentTime(0);
    if (isPlaying) {
      setTimeout(() => startSongLoop(TRACKS[nextIdx]), 50);
    }
  };

  const handlePrev = () => {
    stopAudio();
    const prevIdx = (currentTrackIndex - 1 + TRACKS.length) % TRACKS.length;
    setCurrentTrackIndex(prevIdx);
    setCurrentTime(0);
    if (isPlaying) {
      setTimeout(() => startSongLoop(TRACKS[prevIdx]), 50);
    }
  };

  // Timer loop
  useEffect(() => {
    if (isPlaying) {
      timerIntervalRef.current = window.setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= currentTrack.duration) {
            handleNext();
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    }
    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [isPlaying, currentTrackIndex]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopAudio();
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        try {
          audioCtxRef.current.close();
        } catch (e) {}
      }
    };
  }, []);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <div className="w-full max-w-[340px] bg-white/95 backdrop-blur-2xl rounded-2xl border border-pink-200/90 shadow-2xl overflow-hidden text-slate-800 select-none">
      {/* Top Bar */}
      <div className="px-4 py-2.5 bg-gradient-to-r from-pink-500/15 via-rose-500/15 to-purple-500/15 border-b border-pink-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-xl bg-pink-500 text-white flex items-center justify-center shadow-xs">
            <Music className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-black text-slate-900 flex items-center gap-1.5">
              <span>Apple Music</span>
              {isPlaying && (
                <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-pink-500 text-white font-extrabold animate-pulse">
                  PLAYING
                </span>
              )}
            </h4>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setActiveTab(activeTab === "playlist" ? "now-playing" : "playlist")}
            className="text-[10px] font-bold px-2 py-1 rounded-lg bg-pink-50 hover:bg-pink-100 text-pink-700 transition-colors"
          >
            {activeTab === "playlist" ? "Now Playing" : "All Songs"}
          </button>
          {onClose && (
            <button
              onClick={onClose}
              className="w-5 h-5 rounded-full hover:bg-black/5 flex items-center justify-center text-slate-400 hover:text-slate-700 text-xs font-bold"
              title="Close"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      {activeTab === "playlist" ? (
        /* ALL SONGS LIST (Displayed by default so user can immediately see and click every song) */
        <div className="p-3 space-y-2">
          <div className="text-[10px] font-bold uppercase tracking-wider text-pink-600 px-1 flex items-center justify-between">
            <span>Featured Tracks ({TRACKS.length})</span>
            <span className="text-slate-400 font-normal">Click any song to play</span>
          </div>

          <div className="space-y-1 max-h-60 overflow-y-auto pr-1">
            {TRACKS.map((track, idx) => {
              const isThisTrackActive = currentTrackIndex === idx;
              return (
                <div
                  key={track.id}
                  onClick={() => selectAndPlayTrack(idx)}
                  className={`p-2 rounded-xl flex items-center justify-between transition-all cursor-pointer ${
                    isThisTrackActive
                      ? "bg-pink-100/80 border border-pink-300 shadow-xs"
                      : "hover:bg-pink-50/60 border border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    {/* Album cover / play state icon */}
                    <div
                      className={`w-9 h-9 rounded-lg bg-gradient-to-tr ${track.coverColor} text-white flex items-center justify-center shrink-0 shadow-xs`}
                    >
                      {isThisTrackActive && isPlaying ? (
                        <div className="flex items-end gap-0.5 h-3">
                          <span className="w-0.5 bg-white rounded-full animate-bounce h-2" style={{ animationDelay: "0ms" }} />
                          <span className="w-0.5 bg-white rounded-full animate-bounce h-3" style={{ animationDelay: "150ms" }} />
                          <span className="w-0.5 bg-white rounded-full animate-bounce h-1.5" style={{ animationDelay: "300ms" }} />
                        </div>
                      ) : (
                        <Music className="w-4 h-4" />
                      )}
                    </div>

                    <div className="truncate">
                      <div className={`text-xs font-bold truncate ${isThisTrackActive ? "text-pink-900" : "text-slate-800"}`}>
                        {track.title}
                      </div>
                      <div className="text-[10px] text-slate-500 font-medium truncate">
                        {track.artist}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[10px] font-mono text-slate-400">
                      {formatTime(track.duration)}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (isThisTrackActive) {
                          togglePlay();
                        } else {
                          selectAndPlayTrack(idx);
                        }
                      }}
                      className="w-6 h-6 rounded-full bg-pink-500 hover:bg-pink-600 text-white flex items-center justify-center shadow-xs transition-transform active:scale-90"
                    >
                      {isThisTrackActive && isPlaying ? (
                        <Pause className="w-3 h-3 fill-white" />
                      ) : (
                        <Play className="w-3 h-3 fill-white translate-x-0.5" />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* NOW PLAYING ALBUM VIEW */
        <div className="p-4 space-y-3">
          <div className="relative mx-auto w-36 h-36 rounded-2xl overflow-hidden shadow-lg border border-white flex items-center justify-center">
            <div className={`absolute inset-0 bg-gradient-to-br ${currentTrack.coverColor}`} />

            {/* Rotating Vinyl */}
            <div
              className={`relative w-24 h-24 rounded-full bg-slate-950/85 border-4 border-slate-900 shadow-xl flex items-center justify-center ${
                isPlaying ? "animate-spin" : ""
              }`}
              style={{ animationDuration: "5s" }}
            >
              <div className="w-8 h-8 rounded-full bg-pink-500 flex items-center justify-center border-2 border-slate-950 text-white">
                <Disc3 className="w-4 h-4" />
              </div>
            </div>

            {/* Equalizer Visualizer Overlay */}
            {isPlaying && (
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-end gap-1 px-2.5 py-1 bg-black/50 backdrop-blur-xs rounded-full">
                <span className="w-1 bg-pink-400 rounded-full animate-bounce h-2" style={{ animationDelay: "0ms" }} />
                <span className="w-1 bg-rose-400 rounded-full animate-bounce h-4" style={{ animationDelay: "150ms" }} />
                <span className="w-1 bg-amber-400 rounded-full animate-bounce h-3" style={{ animationDelay: "300ms" }} />
                <span className="w-1 bg-emerald-400 rounded-full animate-bounce h-5" style={{ animationDelay: "100ms" }} />
              </div>
            )}
          </div>

          <div className="text-center space-y-0.5">
            <div className="text-sm font-black text-slate-900 truncate">{currentTrack.title}</div>
            <div className="text-xs text-pink-600 font-bold truncate">{currentTrack.artist}</div>
            <div className="text-[10px] text-slate-400">{currentTrack.album} • {currentTrack.genre}</div>
          </div>
        </div>
      )}

      {/* Persistent Bottom Controls Bar */}
      <div className="p-3 bg-pink-50/70 border-t border-pink-100 space-y-2">
        {/* Scrubber Progress Bar */}
        <div className="space-y-1">
          <div
            className="h-1.5 bg-pink-200/80 rounded-full overflow-hidden cursor-pointer"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const pos = (e.clientX - rect.left) / rect.width;
              setCurrentTime(Math.floor(pos * currentTrack.duration));
            }}
          >
            <div
              className="h-full bg-gradient-to-r from-pink-500 to-rose-500 rounded-full transition-all"
              style={{ width: `${(currentTime / currentTrack.duration) * 100}%` }}
            />
          </div>
          <div className="flex justify-between text-[9px] text-slate-400 font-mono">
            <span>{formatTime(currentTime)}</span>
            <span>{currentTrack.title}</span>
            <span>{formatTime(currentTrack.duration)}</span>
          </div>
        </div>

        {/* Buttons & Volume */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-1.5">
            <button
              onClick={handlePrev}
              className="p-1.5 rounded-full hover:bg-pink-100 text-slate-600 hover:text-pink-600 transition-colors"
              title="Previous Song"
            >
              <SkipBack className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={togglePlay}
              className="w-9 h-9 rounded-full bg-pink-500 hover:bg-pink-600 text-white flex items-center justify-center shadow-md shadow-pink-300 transition-transform active:scale-95"
              title={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white translate-x-0.5" />}
            </button>

            <button
              onClick={handleNext}
              className="p-1.5 rounded-full hover:bg-pink-100 text-slate-600 hover:text-pink-600 transition-colors"
              title="Next Song"
            >
              <SkipForward className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="text-slate-400 hover:text-slate-700"
              title={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted || volume === 0 ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={(e) => {
                setVolume(parseFloat(e.target.value));
                if (isMuted) setIsMuted(false);
              }}
              className="w-16 h-1 bg-pink-200 rounded-lg appearance-none cursor-pointer accent-pink-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
