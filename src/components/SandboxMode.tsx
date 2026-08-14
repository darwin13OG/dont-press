import React, { useState } from 'react';
import { GamePhase, PopupAlert } from '../types';
import { Settings, Sparkles, AlertTriangle, ShieldAlert, Sliders, Palette, Zap } from 'lucide-react';

interface SandboxModeProps {
  isOpen: boolean;
  onClose: () => void;
  onSetPhase: (phase: GamePhase) => void;
  onCustomTextChange: (text: string) => void;
  onTriggerPopup: (popup: PopupAlert) => void;
  onSetCustomColor: (color: string) => void;
}

export const SandboxMode: React.FC<SandboxModeProps> = ({
  isOpen,
  onClose,
  onSetPhase,
  onCustomTextChange,
  onTriggerPopup,
  onSetCustomColor,
}) => {
  const [customText, setCustomText] = useState('SOY LIBRE');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-lg bg-slate-900 border-2 border-emerald-500 rounded-3xl p-6 text-slate-100 shadow-2xl space-y-5">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <Settings className="text-emerald-400 animate-spin-slow" size={24} />
            <h2 className="text-xl font-black text-white uppercase tracking-wider">
              Modo Sandbox Infinito
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white font-bold text-sm bg-slate-800 px-3 py-1 rounded-xl"
          >
            Cerrar
          </button>
        </div>

        <p className="text-xs text-slate-400">
          Has demostrado paciencia suprema. Ahora tienes control absoluto sobre el Botón Inútil.
        </p>

        {/* Custom Button Text */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">
            Texto Personalizado del Botón:
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
              maxLength={20}
            />
            <button
              onClick={() => onCustomTextChange(customText)}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl uppercase tracking-wider"
            >
              Aplicar
            </button>
          </div>
        </div>

        {/* Force Phase selector */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">
            Forzar Fase de Juego:
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(['normal', 'evasive', 'illusion', 'trap', 'patience', 'chaos'] as GamePhase[]).map(
              (p) => (
                <button
                  key={p}
                  onClick={() => onSetPhase(p)}
                  className="py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold uppercase rounded-xl text-slate-300"
                >
                  {p}
                </button>
              )
            )}
          </div>
        </div>

        {/* Force Popups */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">
            Disparar Trampas Falsas:
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() =>
                onTriggerPopup({
                  id: 'bsod-sand',
                  title: 'BSoD Falso',
                  message: 'Crash',
                  type: 'bsod',
                })
              }
              className="py-2 bg-blue-900/60 hover:bg-blue-800 border border-blue-500/50 text-xs font-bold text-blue-200 rounded-xl"
            >
              Pantalla Azul BSoD
            </button>
            <button
              onClick={() =>
                onTriggerPopup({
                  id: 'captcha-sand',
                  title: 'CAPTCHA Falso',
                  message: 'Verificación',
                  type: 'captcha',
                })
              }
              className="py-2 bg-amber-900/60 hover:bg-amber-800 border border-amber-500/50 text-xs font-bold text-amber-200 rounded-xl"
            >
              CAPTCHA Test
            </button>
          </div>
        </div>

        {/* Custom Color Themes */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">
            Estilo de Color del Botón:
          </label>
          <div className="flex gap-2">
            <button
              onClick={() =>
                onSetCustomColor('from-purple-600 via-pink-600 to-indigo-800 border-purple-400')
              }
              className="flex-1 py-2 bg-purple-700 text-white font-bold text-xs rounded-xl"
            >
              Neón Neón
            </button>
            <button
              onClick={() =>
                onSetCustomColor('from-emerald-500 via-teal-600 to-cyan-800 border-emerald-400')
              }
              className="flex-1 py-2 bg-teal-700 text-white font-bold text-xs rounded-xl"
            >
              Verde Matrix
            </button>
            <button
              onClick={() =>
                onSetCustomColor('from-amber-400 via-yellow-500 to-orange-600 border-yellow-300')
              }
              className="flex-1 py-2 bg-amber-600 text-white font-bold text-xs rounded-xl"
            >
              Oro Dorado
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
