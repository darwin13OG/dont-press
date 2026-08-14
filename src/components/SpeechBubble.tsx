import React from 'react';
import { Emotion } from '../types';
import { Sparkles, Bot, AlertTriangle, Flame, ShieldAlert, Heart, Frown, Smile, Skull } from 'lucide-react';

interface SpeechBubbleProps {
  text: string;
  emotion: Emotion;
  isAiThinking?: boolean;
  isAiModeOn?: boolean;
}

export const SpeechBubble: React.FC<SpeechBubbleProps> = ({
  text,
  emotion,
  isAiThinking = false,
  isAiModeOn = false,
}) => {
  // Map emotion to face expression and colors
  const getEmotionDetails = () => {
    switch (emotion) {
      case 'angry':
        return {
          bg: 'bg-red-950/90 border-red-500 text-red-100',
          faceBg: 'bg-red-600',
          eyeColor: 'bg-yellow-300',
          eyes: 'angry',
          mouth: 'curved-down',
          badge: 'Furia',
          badgeBg: 'bg-red-600 text-white',
          Icon: Flame,
        };
      case 'panicked':
        return {
          bg: 'bg-amber-950/90 border-amber-500 text-amber-100',
          faceBg: 'bg-amber-500',
          eyeColor: 'bg-white',
          eyes: 'wide',
          mouth: 'open-wide',
          badge: 'Pánico',
          badgeBg: 'bg-amber-600 text-white',
          Icon: ShieldAlert,
        };
      case 'evil':
        return {
          bg: 'bg-purple-950/90 border-purple-500 text-purple-100',
          faceBg: 'bg-purple-700',
          eyeColor: 'bg-green-400',
          eyes: 'evil-squint',
          mouth: 'evil-grin',
          badge: 'Malvado',
          badgeBg: 'bg-purple-600 text-white',
          Icon: Skull,
        };
      case 'crying':
        return {
          bg: 'bg-blue-950/90 border-blue-500 text-blue-100',
          faceBg: 'bg-blue-600',
          eyeColor: 'bg-cyan-200',
          eyes: 'tears',
          mouth: 'frown',
          badge: 'Derrotado',
          badgeBg: 'bg-blue-600 text-white',
          Icon: Frown,
        };
      case 'sarcastic':
        return {
          bg: 'bg-yellow-950/90 border-yellow-500 text-yellow-100',
          faceBg: 'bg-yellow-500 text-slate-900',
          eyeColor: 'bg-slate-900',
          eyes: 'smug',
          mouth: 'smirk',
          badge: 'Sarcástico',
          badgeBg: 'bg-yellow-500 text-slate-900',
          Icon: AlertTriangle,
        };
      case 'confident':
        return {
          bg: 'bg-emerald-950/90 border-emerald-500 text-emerald-100',
          faceBg: 'bg-emerald-600',
          eyeColor: 'bg-yellow-200',
          eyes: 'cool',
          mouth: 'smile',
          badge: 'Confiado',
          badgeBg: 'bg-emerald-600 text-white',
          Icon: Smile,
        };
      case 'suspicious':
        return {
          bg: 'bg-orange-950/90 border-orange-500 text-orange-100',
          faceBg: 'bg-orange-600',
          eyeColor: 'bg-white',
          eyes: 'squint',
          mouth: 'straight',
          badge: 'Sospecha',
          badgeBg: 'bg-orange-600 text-white',
          Icon: ShieldAlert,
        };
      default:
        return {
          bg: 'bg-slate-900/90 border-slate-700 text-slate-100',
          faceBg: 'bg-red-500',
          eyeColor: 'bg-white',
          eyes: 'normal',
          mouth: 'straight',
          badge: 'Inútil',
          badgeBg: 'bg-slate-700 text-slate-200',
          Icon: Bot,
        };
    }
  };

  const details = getEmotionDetails();
  const Icon = details.Icon;

  return (
    <div className="w-full max-w-2xl mx-auto px-4 my-2 transition-all duration-300">
      <div
        className={`relative rounded-2xl p-4 sm:p-5 border-2 shadow-2xl backdrop-blur-md transition-all duration-300 flex flex-col sm:flex-row items-center gap-4 ${details.bg}`}
      >
        {/* Animated Avatar Face of "El Botón" */}
        <div className="relative flex-shrink-0">
          <div
            className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full flex flex-col items-center justify-center shadow-lg border-2 border-white/20 transition-transform duration-300 hover:scale-105 ${details.faceBg}`}
          >
            {/* Eyes */}
            <div className="flex items-center justify-center gap-3 my-1">
              {details.eyes === 'angry' ? (
                <>
                  <div className="w-3.5 h-1.5 bg-yellow-300 rounded-sm transform rotate-12" />
                  <div className="w-3.5 h-1.5 bg-yellow-300 rounded-sm transform -rotate-12" />
                </>
              ) : details.eyes === 'tears' ? (
                <>
                  <div className="w-3 h-3 bg-cyan-200 rounded-full animate-bounce">😭</div>
                </>
              ) : details.eyes === 'evil-squint' ? (
                <>
                  <div className="w-3 h-1 bg-green-400 transform rotate-12" />
                  <div className="w-3 h-1 bg-green-400 transform -rotate-12" />
                </>
              ) : details.eyes === 'wide' ? (
                <>
                  <div className="w-4 h-4 bg-white rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-black rounded-full animate-ping" />
                  </div>
                  <div className="w-4 h-4 bg-white rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-black rounded-full animate-ping" />
                  </div>
                </>
              ) : details.eyes === 'smug' ? (
                <>
                  <div className="w-3.5 h-1 bg-slate-900 transform -rotate-6" />
                  <div className="w-3.5 h-1.5 bg-slate-900 rounded-t-full" />
                </>
              ) : (
                <>
                  <div className="w-3 h-3 bg-white rounded-full flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-slate-900 rounded-full" />
                  </div>
                  <div className="w-3 h-3 bg-white rounded-full flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-slate-900 rounded-full" />
                  </div>
                </>
              )}
            </div>

            {/* Mouth */}
            <div className="mt-1">
              {details.mouth === 'open-wide' ? (
                <div className="w-5 h-3 bg-black/80 rounded-b-full border-t border-white/40" />
              ) : details.mouth === 'evil-grin' ? (
                <div className="w-6 h-2 bg-black/80 rounded-b-lg border-b border-green-400" />
              ) : details.mouth === 'curved-down' ? (
                <div className="w-5 h-1.5 bg-black/80 rounded-t-full" />
              ) : details.mouth === 'smirk' ? (
                <div className="w-4 h-1.5 bg-slate-900 rounded-br-full transform rotate-6" />
              ) : (
                <div className="w-4 h-1 bg-black/60 rounded-full" />
              )}
            </div>
          </div>

          {/* Badge indicator */}
          <span
            className={`absolute -bottom-2 -right-1 text-[10px] font-black uppercase px-2 py-0.5 rounded-full shadow border border-white/20 flex items-center gap-1 ${details.badgeBg}`}
          >
            <Icon size={10} />
            {details.badge}
          </span>
        </div>

        {/* Text Box */}
        <div className="flex-1 text-center sm:text-left min-h-[60px] flex flex-col justify-center">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
              {isAiModeOn ? (
                <span className="text-amber-400 flex items-center gap-1">
                  <Sparkles size={12} className="animate-spin" /> Narrador IA (Gemini)
                </span>
              ) : (
                <span>Narrador del Botón</span>
              )}
            </span>
          </div>

          {isAiThinking ? (
            <div className="flex items-center gap-2 text-amber-300 italic text-sm animate-pulse">
              <Sparkles size={16} className="animate-spin text-amber-400" />
              <span>El Botón está tramando su respuesta sarcástica...</span>
            </div>
          ) : (
            <p className="text-base sm:text-lg font-bold leading-snug tracking-wide transition-all duration-200">
              "{text}"
            </p>
          )}
        </div>

        {/* Pointer Triangle for speech bubble */}
        <div className="hidden sm:block absolute -left-3 top-1/2 -translate-y-1/2 w-0 h-0 border-y-8 border-y-transparent border-r-8 border-r-slate-800" />
      </div>
    </div>
  );
};
