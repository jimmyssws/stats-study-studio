import React, { useState, useEffect, useRef } from 'react';
import { Timer, Play, Pause, RotateCcw, Volume2, VolumeX, Maximize2, Minimize2, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function FocusTimer({ onSessionCompleted }) {
  const [mode, setMode] = useState('pomodoro');
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [ambientSound, setAmbientSound] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const audioCtxRef = useRef(null);
  const noiseNodeRef = useRef(null);
  const gainNodeRef = useRef(null);

  const handleModeChange = (newMode) => {
    setMode(newMode);
    setIsRunning(false);
    if (newMode === 'pomodoro') setTimeLeft(25 * 60);
    else if (newMode === 'shortBreak') setTimeLeft(5 * 60);
    else if (newMode === 'longBreak') setTimeLeft(15 * 60);
    else if (newMode === 'deepWork') setTimeLeft(50 * 60);
  };

  useEffect(() => {
    let interval = null;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
      stopAmbient();
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 }
      });
      if (onSessionCompleted) {
        onSessionCompleted(mode === 'deepWork' ? 50 : 25);
      }
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const startAmbient = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioContext();
      audioCtxRef.current = ctx;

      const bufferSize = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0.0;

      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + (0.02 * white)) / 1.02;
        lastOut = data[i];
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const gain = ctx.createGain();
      gain.gain.value = 0.04;
      noise.connect(gain);
      gain.connect(ctx.destination);

      noise.start();
      noiseNodeRef.current = noise;
      gainNodeRef.current = gain;
      setAmbientSound(true);
    } catch (e) {
      console.error('Audio init error:', e);
    }
  };

  const stopAmbient = () => {
    if (noiseNodeRef.current) {
      try {
        noiseNodeRef.current.stop();
        noiseNodeRef.current.disconnect();
      } catch (e) {}
    }
    if (audioCtxRef.current) {
      try {
        audioCtxRef.current.close();
      } catch (e) {}
    }
    setAmbientSound(false);
  };

  const toggleAmbient = () => {
    if (ambientSound) stopAmbient();
    else startAmbient();
  };

  useEffect(() => {
    return () => stopAmbient();
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const totalDuration = mode === 'pomodoro' ? 25 * 60 : mode === 'shortBreak' ? 5 * 60 : mode === 'longBreak' ? 15 * 60 : 50 * 60;
  const progressPercent = ((totalDuration - timeLeft) / totalDuration) * 100;

  return (
    <div className={`max-w-xl mx-auto space-y-6 ${
      isFullscreen ? 'fixed inset-0 z-50 bg-[#fbfbfa] p-8 flex flex-col justify-center items-center' : ''
    }`}>
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#e8e8e5] pb-4 w-full">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
            <h1 className="font-semibold text-lg text-[#191919]">
              Odaklanma Sayacı (Pomodoro)
            </h1>
          </div>
          <p className="text-xs text-[#737373] mt-1">
            Derin odaklanma ve mola döngüleriyle verimli çalışma seansı.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleAmbient}
            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm ${
              ambientSound
                ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                : 'bg-white border-[#e8e8e5] text-[#737373] hover:text-[#191919]'
            }`}
            title="Ortam Sesi (Brownian Noise)"
          >
            {ambientSound ? <Volume2 className="w-3.5 h-3.5 text-emerald-600 animate-pulse" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{ambientSound ? 'Ses: Açık' : 'Brown Noise'}</span>
          </button>

          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-2 rounded-xl bg-white border border-[#e8e8e5] text-[#737373] hover:text-[#191919] shadow-sm transition-all"
            title="Tam Ekran"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Timer Card */}
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#e8e8e5] shadow-md text-center space-y-8">
        
        {/* Mode Selector */}
        <div className="inline-flex items-center p-1 rounded-2xl bg-[#f5f5f2] border border-[#e8e8e5]">
          <button
            onClick={() => handleModeChange('pomodoro')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              mode === 'pomodoro' 
                ? 'bg-white text-[#191919] shadow-sm' 
                : 'text-[#737373] hover:text-[#191919]'
            }`}
          >
            Pomodoro (25dk)
          </button>
          <button
            onClick={() => handleModeChange('deepWork')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              mode === 'deepWork' 
                ? 'bg-white text-[#191919] shadow-sm' 
                : 'text-[#737373] hover:text-[#191919]'
            }`}
          >
            Deep Work (50dk)
          </button>
          <button
            onClick={() => handleModeChange('shortBreak')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              mode === 'shortBreak' 
                ? 'bg-white text-[#191919] shadow-sm' 
                : 'text-[#737373] hover:text-[#191919]'
            }`}
          >
            Kısa Mola (5dk)
          </button>
        </div>

        {/* Big Digital Clock */}
        <div className="py-2">
          <div className="text-6xl sm:text-7xl font-mono font-bold tracking-tight text-[#191919]">
            {formatTime(timeLeft)}
          </div>
          
          <div className="text-xs text-[#737373] font-medium mt-3">
            {isRunning 
              ? (mode === 'shortBreak' || mode === 'longBreak' ? '☕ Mola zamanı, zihnini dinlendir.' : '🔥 Derin odaklanma modu devrede...') 
              : 'Hazır olduğunda başlat'}
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full h-2 rounded-full bg-[#e8e8e5] overflow-hidden max-w-md mx-auto">
          <div
            className="h-full bg-emerald-600 transition-all duration-300 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Control Buttons */}
        <div className="flex items-center justify-center gap-4 pt-2">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className={`px-8 py-3.5 rounded-2xl text-sm font-semibold shadow-md transition-all flex items-center gap-2 active:scale-95 ${
              isRunning
                ? 'bg-amber-500 hover:bg-amber-600 text-white'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white'
            }`}
          >
            {isRunning ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
            <span>{isRunning ? 'Durdur' : 'Başlat'}</span>
          </button>

          <button
            onClick={() => {
              setIsRunning(false);
              handleModeChange(mode);
            }}
            className="p-3.5 rounded-2xl bg-white hover:bg-gray-50 border border-[#e8e8e5] text-[#737373] hover:text-[#191919] shadow-sm transition-all"
            title="Sıfırla"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
}
