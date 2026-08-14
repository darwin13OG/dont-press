import React from 'react';
import { Achievement, PlayerStats } from '../types';
import { 
  Trophy, X, MousePointerClick, Flame, Zap, ShieldAlert, 
  Wind, Eye, Skull, Terminal, Timer, PauseCircle, Binary, 
  VolumeX, Sparkles, RotateCcw, Move, Lock, CheckCircle2 
} from 'lucide-react';

interface AchievementsModalProps {
  isOpen: boolean;
  onClose: () => void;
  achievements: Achievement[];
  stats: PlayerStats;
  onResetStats: () => void;
}

export const AchievementsModal: React.FC<AchievementsModalProps> = ({
  isOpen,
  onClose,
  achievements,
  stats,
  onResetStats,
}) => {
  if (!isOpen) return null;

  // Icon mapping helper
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'MousePointerClick': return MousePointerClick;
      case 'Flame': return Flame;
      case 'Zap': return Zap;
      case 'ShieldAlert': return ShieldAlert;
      case 'Wind': return Wind;
      case 'Eye': return Eye;
      case 'Skull': return Skull;
      case 'Terminal': return Terminal;
      case 'Timer': return Timer;
      case 'PauseCircle': return PauseCircle;
      case 'Binary': return Binary;
      case 'VolumeX': return VolumeX;
      case 'Sparkles': return Sparkles;
      case 'RotateCcw': return RotateCcw;
      case 'Move': return Move;
      default: return Trophy;
    }
  };

  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const progressPercent = Math.round((unlockedCount / achievements.length) * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-2xl bg-slate-900 border-2 border-amber-500/50 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="p-5 bg-slate-800/80 border-b border-slate-700/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-500/20 text-amber-400 rounded-2xl border border-amber-500/30">
              <Trophy size={24} />
            </div>
            <div>
              <h2 className="text-xl font-black text-white tracking-wide uppercase">Logros Desbloqueados</h2>
              <p className="text-xs text-slate-400 font-medium">
                Progreso general: <span className="text-amber-400 font-bold">{unlockedCount} / {achievements.length}</span> ({progressPercent}%)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-700/60 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-950 h-2">
          <div
            className="bg-gradient-to-r from-amber-500 to-yellow-400 h-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Player Stats Summary Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-800/60 p-3 rounded-2xl border border-slate-700/60 text-center">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Total Clics</span>
              <span className="text-xl font-black text-amber-400">{stats.totalClicks}</span>
            </div>
            <div className="bg-slate-800/60 p-3 rounded-2xl border border-slate-700/60 text-center">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Récord Clics</span>
              <span className="text-xl font-black text-red-400">{stats.maxClicks}</span>
            </div>
            <div className="bg-slate-800/60 p-3 rounded-2xl border border-slate-700/60 text-center">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Esquives Atrapados</span>
              <span className="text-xl font-black text-cyan-400">{stats.dodgeClicks}</span>
            </div>
            <div className="bg-slate-800/60 p-3 rounded-2xl border border-slate-700/60 text-center">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Mantenidos (5s)</span>
              <span className="text-xl font-black text-emerald-400">{stats.holdSuccesses}</span>
            </div>
          </div>

          {/* Achievements Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {achievements.map((item) => {
              const IconComponent = getIcon(item.icon);
              const isLockedSecret = item.secret && !item.unlocked;

              return (
                <div
                  key={item.id}
                  className={`p-4 rounded-2xl border transition-all flex items-start gap-3.5 ${
                    item.unlocked
                      ? 'bg-amber-950/30 border-amber-500/50 text-slate-100 shadow-lg'
                      : 'bg-slate-950/40 border-slate-800 text-slate-500 opacity-70'
                  }`}
                >
                  <div
                    className={`p-3 rounded-xl flex-shrink-0 ${
                      item.unlocked
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                        : 'bg-slate-800 text-slate-600'
                    }`}
                  >
                    {isLockedSecret ? <Lock size={20} /> : <IconComponent size={20} />}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <h4
                        className={`text-sm font-bold tracking-wide ${
                          item.unlocked ? 'text-amber-300' : 'text-slate-400'
                        }`}
                      >
                        {isLockedSecret ? '??? (Logro Secreto)' : item.title}
                      </h4>
                      {item.unlocked && <CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0" />}
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5 leading-snug">
                      {isLockedSecret ? 'Sigue jugando y haciendo cosas locas para descubrirlo.' : item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
          <button
            onClick={() => {
              if (
                confirm(
                  '¿Seguro que deseas reiniciar tu récord y borrar los recuerdos del botón? ¡El botón podría ponerse triste!'
                )
              ) {
                onResetStats();
              }
            }}
            className="text-xs font-bold text-red-400 hover:text-red-300 hover:underline transition-all"
          >
            Reiniciar Récords y Logros
          </button>

          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-xl text-xs uppercase tracking-wider transition-colors shadow-lg"
          >
            Cerrar Panel
          </button>
        </div>
      </div>
    </div>
  );
};
