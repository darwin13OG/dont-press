import React from 'react';
import { GamePhase } from '../types';
import { Volume2, VolumeX, Sparkles, Trophy, RotateCcw, Flame, ShieldAlert } from 'lucide-react';

interface StatsPanelProps {
  clickCount: number;
  maxClicks: number;
  angerLevel: number; // 0 to 100
  phase: GamePhase;
  isMuted: boolean;
  onToggleMute: () => void;
  isAiModeOn: boolean;
  onToggleAiMode: () => void;
  unlockedAchievementsCount: number;
  totalAchievementsCount: number;
  onOpenAchievements: () => void;
  onResetGame: () => void;
}

export const StatsPanel: React.FC<StatsPanelProps> = ({
  clickCount,
  maxClicks,
  angerLevel,
  phase,
  isMuted,
  onToggleMute,
  isAiModeOn,
  onToggleAiMode,
  unlockedAchievementsCount,
  totalAchievementsCount,
  onOpenAchievements,
  onResetGame,
}) => {
  // Dynamic humorous status tag instead of rigid phase names
  const getStatusLabel = () => {
    if (clickCount >= 50) return '⚡ CAOS TOTAL';
    if (clickCount >= 35) return '🌀 MODALIDAD DEMENTE';
    if (clickCount >= 20) return '🔥 MODO BERRINCHE';
    if (clickCount >= 10) return '💨 MODO TRAVIESO';
    if (clickCount >= 5) return '👀 MODO SOSPECHOSO';
    return '✨ MODO INÚTIL';
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-900/80 border border-slate-700/80 rounded-2xl backdrop-blur-md shadow-xl my-2">
      {/* Click Counter & Anger Meter */}
      <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-start">
        {/* Click Counter */}
        <div className="flex items-center gap-2">
          <div className="p-2 bg-red-600/20 text-red-400 rounded-xl border border-red-500/30">
            <Flame size={20} className="animate-pulse" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Clics</span>
            <span className="text-xl sm:text-2xl font-black text-white font-mono leading-none">
              {clickCount}
            </span>
          </div>
        </div>

        {/* Anger Level Gauge Bar */}
        <div className="flex-1 sm:w-44 px-2">
          <div className="flex justify-between items-center mb-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Furia: <span className="text-red-400 font-black">{angerLevel}%</span>
            </span>
            <span className="text-[10px] font-extrabold text-amber-400">{getStatusLabel()}</span>
          </div>
          <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-800 p-0.5">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                angerLevel >= 80
                  ? 'bg-red-600 shadow-[0_0_12px_rgba(239,68,68,0.8)]'
                  : angerLevel >= 50
                  ? 'bg-orange-500'
                  : angerLevel >= 25
                  ? 'bg-amber-400'
                  : 'bg-emerald-400'
              }`}
              style={{ width: `${angerLevel}%` }}
            />
          </div>
        </div>
      </div>

      {/* Control Action Buttons */}
      <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
        {/* Gemini AI Toggle */}
        <button
          onClick={onToggleAiMode}
          title="Activar/Desactivar Narrador IA (Gemini)"
          className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-md ${
            isAiModeOn
              ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 shadow-amber-500/20'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
          }`}
        >
          <Sparkles size={14} className={isAiModeOn ? 'animate-spin' : ''} />
          <span className="hidden xs:inline">Narrador</span> IA
        </button>

        {/* Achievements Drawer Trigger Button */}
        <button
          onClick={onOpenAchievements}
          className="px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-400 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all shadow-md"
        >
          <Trophy size={14} />
          <span>Logros ({unlockedAchievementsCount}/{totalAchievementsCount})</span>
        </button>

        {/* Mute Sound Button */}
        <button
          onClick={onToggleMute}
          title={isMuted ? 'Activar sonido' : 'Silenciar'}
          className={`p-2 rounded-xl text-xs font-bold border transition-all ${
            isMuted
              ? 'bg-red-950/60 border-red-600/50 text-red-400'
              : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
          }`}
        >
          {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>

        {/* Reset Progress Button */}
        <button
          onClick={() => {
            if (confirm('¿Reiniciar el juego? El botón se burlará de tu decisión.')) {
              onResetGame();
            }
          }}
          title="Reiniciar Juego"
          className="p-2 bg-slate-800 hover:bg-red-900/60 hover:text-red-300 border border-slate-700 text-slate-400 rounded-xl transition-all"
        >
          <RotateCcw size={16} />
        </button>
      </div>
    </div>
  );
};
