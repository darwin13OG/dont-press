import React, { useState, useEffect, useRef } from 'react';
import { GamePhase, DecoyButton } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, Lock, ShieldAlert, Sparkles, Flame } from 'lucide-react';

interface GiantButtonProps {
  buttonText: string;
  phase: GamePhase;
  angerLevel: number; // 0 to 100
  onClick: (e?: React.MouseEvent | React.TouchEvent) => void;
  onDodge?: () => void;
  onHoldComplete?: () => void;
  onHoldPulse?: (progress: number) => void;
  onDecoyClick?: (decoyId: string) => void;
  decoys?: DecoyButton[];
  isHoldingActive?: boolean;
  isGreenLight?: boolean; // For Red Light Green Light minigame
  isEvasiveActive?: boolean;
  isSpinning?: boolean;
  buttonScale?: number;
  customColor?: string;
}

export const GiantButton: React.FC<GiantButtonProps> = ({
  buttonText,
  phase,
  angerLevel,
  onClick,
  onDodge,
  onHoldComplete,
  onHoldPulse,
  onDecoyClick,
  decoys = [],
  isHoldingActive = false,
  isGreenLight = true,
  isEvasiveActive = false,
  isSpinning = false,
  buttonScale = 1.0,
  customColor,
}) => {
  // Dodge position offsets relative to center
  const [dodgeOffset, setDodgeOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isPressing, setIsPressing] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0); // 0 to 100
  const holdTimerRef = useRef<NodeJS.Timeout | null>(null);
  const dodgeTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-recenter when evasive mode is disabled
  useEffect(() => {
    if (!isEvasiveActive && phase !== 'evasive') {
      setDodgeOffset({ x: 0, y: 0 });
    }
  }, [isEvasiveActive, phase]);

  // Dodge handling when hovering/touching/approaching button
  const handleMouseEnterOrTouch = () => {
    if (isEvasiveActive || phase === 'evasive') {
      // Calculate random dodge offset within bounds
      const randomX = (Math.random() - 0.5) * 320; // -160px to +160px
      const randomY = (Math.random() - 0.5) * 260; // -130px to +130px
      setDodgeOffset({ x: randomX, y: randomY });
      if (onDodge) onDodge();

      // Clear existing dodge reset timer
      if (dodgeTimerRef.current) clearTimeout(dodgeTimerRef.current);

      // Auto-recenter back after 1.2 seconds so it doesn't stay permanently off-center
      dodgeTimerRef.current = setTimeout(() => {
        setDodgeOffset({ x: 0, y: 0 });
      }, 1200);
    }
  };

  // Hold mechanic handling
  const startHold = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    setIsPressing(true);

    if (isHoldingActive || phase === 'patience') {
      setHoldProgress(0);
      let elapsedMs = 0;
      const totalMs = 5000; // 5 seconds hold requirement

      if (holdTimerRef.current) clearInterval(holdTimerRef.current);

      holdTimerRef.current = setInterval(() => {
        elapsedMs += 100;
        const progress = Math.min(100, Math.floor((elapsedMs / totalMs) * 100));
        setHoldProgress(progress);

        if (onHoldPulse) onHoldPulse(progress);

        if (elapsedMs >= totalMs) {
          if (holdTimerRef.current) clearInterval(holdTimerRef.current);
          setIsPressing(false);
          setHoldProgress(0);
          if (onHoldComplete) onHoldComplete();
        }
      }, 100);
    }
  };

  const cancelHold = () => {
    setIsPressing(false);
    if (holdTimerRef.current) {
      clearInterval(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    setHoldProgress(0);
  };

  // Determine button size & scale class based on phase and prop
  const getScaleFactor = () => {
    if (buttonScale !== 1.0) return buttonScale;
    if (phase === 'illusion') {
      return angerLevel > 50 ? 1.3 : 0.7;
    }
    return 1.0;
  };

  // Determine button color based on anger & phase
  const getButtonColorStyles = () => {
    if (customColor) return customColor;

    if (phase === 'patience' && !isGreenLight) {
      // Red light mode
      return 'from-red-700 via-red-800 to-red-950 border-red-500 shadow-red-900/50';
    }

    if (phase === 'patience' && isGreenLight) {
      // Green light mode
      return 'from-emerald-500 via-green-600 to-emerald-800 border-emerald-400 shadow-emerald-900/60 animate-pulse';
    }

    if (angerLevel >= 80) {
      return 'from-red-600 via-rose-700 to-red-900 border-red-400 shadow-red-900/80';
    } else if (angerLevel >= 50) {
      return 'from-orange-500 via-amber-600 to-red-700 border-orange-400 shadow-orange-900/60';
    } else if (angerLevel >= 25) {
      return 'from-amber-500 via-yellow-600 to-orange-700 border-yellow-400 shadow-yellow-900/50';
    }

    // Default Emergency Red
    return 'from-red-500 via-red-600 to-red-800 border-red-300 shadow-red-950/80';
  };

  return (
    <div className="relative w-full max-w-lg min-h-[320px] flex items-center justify-center my-4 select-none touch-none">
      {/* Decoys rendering when in Illusion Phase */}
      {phase === 'illusion' && decoys.length > 0 && (
        <div className="absolute inset-0 pointer-events-auto">
          {decoys.map((decoy) => (
            <motion.button
              key={decoy.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              style={{ left: `${decoy.x}%`, top: `${decoy.y}%` }}
              onClick={() => onDecoyClick && onDecoyClick(decoy.id)}
              className="absolute -translate-x-1/2 -translate-y-1/2 px-4 py-2 sm:px-6 sm:py-3 rounded-full bg-gradient-to-b from-red-600 to-red-900 border-2 border-red-300 shadow-lg text-white font-black text-xs sm:text-sm tracking-wider uppercase active:scale-90 transition-transform cursor-pointer"
            >
              {decoy.label}
            </motion.button>
          ))}
        </div>
      )}

      {/* Main Giant Button Container */}
      <motion.div
        animate={{
          x: dodgeOffset.x,
          y: dodgeOffset.y,
          scale: getScaleFactor(),
          rotate: isSpinning ? 360 : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: (isEvasiveActive || phase === 'evasive') ? 450 : 220,
          damping: (isEvasiveActive || phase === 'evasive') ? 12 : 20,
        }}
        onMouseEnter={handleMouseEnterOrTouch}
        onTouchStart={handleMouseEnterOrTouch}
        onPointerDown={handleMouseEnterOrTouch}
        className="relative z-10 flex flex-col items-center justify-center cursor-pointer"
      >
        {/* Outer Bevel Guard Ring */}
        <div className="relative p-4 sm:p-6 rounded-full bg-slate-900/80 border-4 border-slate-700/80 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-sm">
          {/* Circular Progress Ring for Hold Mode */}
          {(isHoldingActive || phase === 'patience') && holdProgress > 0 && (
            <svg className="absolute -inset-2 w-[calc(100%+16px)] h-[calc(100%+16px)] rotate-90 pointer-events-none">
              <circle
                cx="50%"
                cy="50%"
                r="46%"
                className="stroke-amber-400/30 fill-none stroke-[8px]"
              />
              <circle
                cx="50%"
                cy="50%"
                r="46%"
                className="stroke-amber-400 fill-none stroke-[8px] transition-all duration-100 ease-linear"
                strokeDasharray="290"
                strokeDashoffset={290 - (290 * holdProgress) / 100}
                strokeLinecap="round"
              />
            </svg>
          )}

          {/* THE GIANT 3D BUTTON BODY */}
          <button
            onMouseDown={startHold}
            onMouseUp={cancelHold}
            onMouseLeave={cancelHold}
            onTouchStart={startHold}
            onTouchEnd={cancelHold}
            onClick={(e) => {
              if (dodgeTimerRef.current) clearTimeout(dodgeTimerRef.current);
              setDodgeOffset({ x: 0, y: 0 });
              if (phase !== 'patience') onClick(e);
            }}
            className={`
              relative w-48 h-48 sm:w-60 sm:h-60 rounded-full
              bg-gradient-to-b ${getButtonColorStyles()}
              border-b-8 sm:border-b-[12px] border-black/40
              shadow-[0_15px_30px_rgba(0,0,0,0.6),inset_0_4px_10px_rgba(255,255,255,0.4)]
              flex flex-col items-center justify-center text-center p-6
              transition-all duration-100 ease-out active:scale-95 active:translate-y-2 active:shadow-none
              group overflow-hidden
            `}
          >
            {/* Plastic Sheen Reflection Curve */}
            <div className="absolute top-0 left-1/4 w-1/2 h-1/3 bg-white/25 rounded-full blur-[1px] pointer-events-none transform -rotate-12" />

            {/* Hold progress percentage overlay */}
            {(isHoldingActive || phase === 'patience') && holdProgress > 0 && (
              <span className="absolute top-4 text-xs font-black text-amber-300 animate-pulse">
                {holdProgress}% MANTENIDO
              </span>
            )}

            {/* Inner Content Label */}
            <div className="relative z-10 flex flex-col items-center justify-center gap-1">
              <Flame
                className={`w-6 h-6 sm:w-8 sm:h-8 transition-transform group-hover:scale-110 ${
                  angerLevel > 50 ? 'text-amber-300 animate-bounce' : 'text-white/80'
                }`}
              />
              <span className="text-white font-black text-lg sm:text-2xl tracking-wider uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] leading-tight">
                {buttonText || 'NO ME PRESIONES'}
              </span>
              <span className="text-[10px] sm:text-xs font-bold text-white/70 uppercase tracking-widest mt-1">
                {phase === 'patience'
                  ? 'MANTÉN 5 SEG'
                  : phase === 'evasive'
                  ? '¡ALCANZAME!'
                  : 'Peligro Absoluto'}
              </span>
            </div>

            {/* Bottom Shadow Edge for 3D depth */}
            <div className="absolute bottom-0 inset-x-0 h-4 bg-black/40 blur-[2px]" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};
