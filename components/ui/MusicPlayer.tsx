"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, SkipForward, SkipBack, Music, Volume2, VolumeX, X } from "lucide-react";

type Track = {
  id: string;
  title: string;
  artist: string;
  audio_url: string;
  cover_url: string | null;
};

export default function MusicPlayer({ tracks }: { tracks?: Track[] | null }) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const displayTracks = tracks && tracks.length > 0 ? tracks : [
    { id: 'empty', title: 'No Music Added', artist: 'Admin Dashboard', audio_url: '', cover_url: null }
  ];

  const currentTrack = displayTracks[currentIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const nextTrack = () => {
    setCurrentIndex((prev) => (prev + 1) % displayTracks.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentIndex((prev) => (prev - 1 + displayTracks.length) % displayTracks.length);
    setIsPlaying(true);
  };

  const handleEnded = () => {
    nextTrack();
  };

  useEffect(() => {
    if (audioRef.current && isPlaying) {
      audioRef.current.play().catch(() => setIsPlaying(false));
    }
  }, [currentIndex, isPlaying]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <audio
        ref={audioRef}
        src={currentTrack.audio_url}
        onEnded={handleEnded}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-4 w-72 glass-card rounded-2xl overflow-hidden shadow-2xl"
            style={{ border: "1px solid rgba(255,255,255,0.1)", background: "rgba(10,10,15,0.95)" }}
          >
            {/* Header */}
            <div className="px-4 py-3 border-b flex justify-between items-center" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
              <span className="text-xs font-bold uppercase tracking-wider text-[#8888a8] flex items-center gap-2">
                <Music size={12} /> Now Playing
              </span>
              <button onClick={() => setIsOpen(false)} className="text-[#8888a8] hover:text-white transition-colors">
                <X size={16} />
              </button>
            </div>

            {/* Track Info */}
            <div className="p-4 flex items-center gap-4">
              <div className="w-14 h-14 rounded-lg overflow-hidden relative flex-shrink-0 bg-[#ffffff0a] flex items-center justify-center">
                {currentTrack.cover_url ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img src={currentTrack.cover_url} alt="Cover" className="w-full h-full object-cover" />
                ) : (
                  <Music className="text-[#4f9dff]" size={20} />
                )}
                {isPlaying && (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-1">
                    <motion.div animate={{ height: [4, 12, 4] }} transition={{ repeat: Infinity, duration: 0.8 }} className="w-1 bg-[#4f9dff] rounded-full" />
                    <motion.div animate={{ height: [4, 16, 4] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0.2 }} className="w-1 bg-[#a78bfa] rounded-full" />
                    <motion.div animate={{ height: [4, 8, 4] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0.4 }} className="w-1 bg-[#22d3ee] rounded-full" />
                  </div>
                )}
              </div>
              <div className="overflow-hidden">
                <h4 className="text-sm font-bold text-white truncate" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {currentTrack.title}
                </h4>
                <p className="text-xs text-[#8888a8] truncate">{currentTrack.artist}</p>
              </div>
            </div>

            {/* Controls */}
            <div className="px-4 pb-4 pt-1 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <button onClick={prevTrack} className="text-[#8888a8] hover:text-white transition-colors">
                  <SkipBack size={18} />
                </button>
                <button 
                  onClick={togglePlay} 
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white transition-transform hover:scale-105 active:scale-95"
                  style={{ background: "linear-gradient(135deg, #4f9dff, #a78bfa)" }}
                >
                  {isPlaying ? <Pause size={18} className="fill-current" /> : <Play size={18} className="fill-current ml-1" />}
                </button>
                <button onClick={nextTrack} className="text-[#8888a8] hover:text-white transition-colors">
                  <SkipForward size={18} />
                </button>
              </div>

              {/* Volume */}
              <div className="flex items-center gap-2 group relative">
                <button onClick={() => setIsMuted(!isMuted)} className="text-[#8888a8] hover:text-white transition-colors">
                  {isMuted || volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>
                
                {/* Volume slider (appears on hover) */}
                <div className="absolute right-0 bottom-full mb-2 bg-[#1a1a24] p-3 rounded-lg border border-[#ffffff15] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <input 
                    type="range" 
                    min="0" max="1" step="0.01" 
                    value={isMuted ? 0 : volume}
                    onChange={(e) => {
                      setVolume(parseFloat(e.target.value));
                      setIsMuted(false);
                    }}
                    className="h-24 w-1 flex-col"
                    style={{ writingMode: "vertical-lr", direction: "rtl" }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button (when closed) */}
      {!isOpen && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg shadow-[#4f9dff]/20 text-white relative group"
          style={{ 
            background: "linear-gradient(135deg, rgba(79,157,255,0.8), rgba(167,139,250,0.8))",
            backdropFilter: "blur(10px)"
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isPlaying ? (
             <div className="flex items-center gap-1">
               <motion.div animate={{ height: [6, 14, 6] }} transition={{ repeat: Infinity, duration: 0.8 }} className="w-1 bg-white rounded-full" />
               <motion.div animate={{ height: [6, 20, 6] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0.2 }} className="w-1 bg-white rounded-full" />
               <motion.div animate={{ height: [6, 10, 6] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0.4 }} className="w-1 bg-white rounded-full" />
             </div>
          ) : (
            <Music size={24} />
          )}
          
          <div className="absolute inset-0 rounded-full border border-white/30 group-hover:border-white/60 transition-colors" />
        </motion.button>
      )}
    </div>
  );
}
