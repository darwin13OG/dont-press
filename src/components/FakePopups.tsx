import React, { useState, useEffect } from 'react';
import { PopupAlert } from '../types';
import { AlertTriangle, ShieldAlert, Terminal, CheckCircle2, RefreshCw, X, Flame } from 'lucide-react';

interface FakePopupsProps {
  activePopup: PopupAlert | null;
  onDismiss: () => void;
  onCaptchaSuccess: () => void;
}

export const FakePopups: React.FC<FakePopupsProps> = ({
  activePopup,
  onDismiss,
  onCaptchaSuccess,
}) => {
  const [countdown, setCountdown] = useState(10);
  const [selectedCaptcha, setSelectedCaptcha] = useState<number[]>([]);

  // Countdown timer effect
  useEffect(() => {
    if (activePopup?.type === 'countdown') {
      let currentVal = 10;
      setCountdown(10);
      const timer = setInterval(() => {
        currentVal -= 1;
        setCountdown(currentVal);
        if (currentVal <= 0) {
          clearInterval(timer);
          onDismiss();
        }
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [activePopup, onDismiss]);

  if (!activePopup) return null;

  // CAPTCHA images options
  const captchaImages = [
    { id: 1, label: 'Botón Enojado', isButton: true, emoji: '🔴' },
    { id: 2, label: 'Gato Feliz', isButton: false, emoji: '🐱' },
    { id: 3, label: 'Botón Llorando', isButton: true, emoji: '😭' },
    { id: 4, label: 'Manzana Verde', isButton: false, emoji: '🍏' },
    { id: 5, label: 'Botón con Capa', isButton: true, emoji: '🦸‍♂️' },
    { id: 6, label: 'Coche Rojo', isButton: false, emoji: '🚗' },
  ];

  const handleCaptchaToggle = (id: number) => {
    if (selectedCaptcha.includes(id)) {
      setSelectedCaptcha(selectedCaptcha.filter((i) => i !== id));
    } else {
      setSelectedCaptcha([...selectedCaptcha, id]);
    }
  };

  const handleVerifyCaptcha = () => {
    const correctIds = [1, 3, 5];
    const isCorrect =
      selectedCaptcha.length === correctIds.length &&
      correctIds.every((id) => selectedCaptcha.includes(id));

    if (isCorrect) {
      onCaptchaSuccess();
    } else {
      alert('¡Incorrecto! El botón sospecha que eres un bot spameador de clics. Inténtalo de nuevo.');
      setSelectedCaptcha([]);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      {/* 1. BLUE SCREEN OF DEATH (BSoD) */}
      {activePopup.type === 'bsod' && (
        <div className="w-full max-w-3xl bg-blue-700 text-white p-8 rounded-lg font-mono shadow-2xl border-4 border-blue-400">
          <div className="text-6xl mb-4 font-black">:(</div>
          <h2 className="text-2xl font-bold mb-4">
            Se ha producido un problema y el Botón Inútil debe colapsar emocionalmente.
          </h2>
          <p className="text-sm text-blue-100 mb-6 leading-relaxed">
            Solo estamos recopilando información sobre tu obsesión por presionar cosas.
            <br />
            Código de detención: <span className="font-bold underline">HUMAN_TOO_PERSISTENT_EXCEPTION</span>
          </p>
          <div className="bg-blue-900/60 p-4 rounded mb-6 text-xs text-blue-200">
            Fichero: /sys/emotions/button_patience.dll
            <br />
            Porcentaje completado: 99%... esperando que te aburras.
          </div>
          <button
            onClick={onDismiss}
            className="px-6 py-3 bg-white text-blue-800 font-bold rounded shadow hover:bg-blue-100 transition-colors uppercase"
          >
            Aceptar mi destino y continuar
          </button>
        </div>
      )}

      {/* 2. CAPTCHA TEST */}
      {activePopup.type === 'captcha' && (
        <div className="w-full max-w-md bg-slate-900 border-2 border-amber-500 rounded-2xl shadow-2xl p-6 text-slate-100">
          <div className="bg-amber-500/20 border border-amber-500/40 p-3 rounded-lg mb-4 flex items-center gap-3">
            <ShieldAlert className="text-amber-400 flex-shrink-0" size={24} />
            <div>
              <h3 className="font-black text-amber-400 uppercase text-sm">Verificación de Seguridad</h3>
              <p className="text-xs text-slate-300">Selecciona todas las imágenes que contengan UN BOTÓN ESTRUSADO.</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-6">
            {captchaImages.map((img) => {
              const isSelected = selectedCaptcha.includes(img.id);
              return (
                <button
                  key={img.id}
                  onClick={() => handleCaptchaToggle(img.id)}
                  className={`aspect-square rounded-xl border-2 flex flex-col items-center justify-center p-2 text-2xl transition-all ${
                    isSelected
                      ? 'border-emerald-400 bg-emerald-950/60 scale-95'
                      : 'border-slate-700 bg-slate-800 hover:border-slate-500'
                  }`}
                >
                  <span>{img.emoji}</span>
                  <span className="text-[10px] text-slate-400 font-bold mt-1">{img.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleVerifyCaptcha}
              className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2 uppercase text-sm"
            >
              <CheckCircle2 size={18} /> Verificar Humano
            </button>
          </div>
        </div>
      )}

      {/* 3. FAKE COUNTDOWN / SELF-DESTRUCT */}
      {activePopup.type === 'countdown' && (
        <div className="w-full max-w-md bg-red-950 border-4 border-red-600 rounded-2xl shadow-2xl p-6 text-red-100 text-center animate-pulse">
          <AlertTriangle className="mx-auto text-red-500 mb-2 animate-bounce" size={48} />
          <h2 className="text-2xl font-black uppercase text-red-400 mb-2">¡ALERTA DE DESTRUCCIÓN!</h2>
          <p className="text-sm text-red-200 mb-4">
            Has presionado el botón demasiado rápido. Autodestrucción ficticia iniciada:
          </p>
          <div className="text-6xl font-black text-red-500 my-4 font-mono tracking-widest">
            00:{countdown < 10 ? `0${countdown}` : countdown}
          </div>
          <p className="text-xs text-red-300 italic mb-6">
            (Tranquilo, ningún píxel real sufrirá daños).
          </p>
          <button
            onClick={onDismiss}
            className="w-full py-3 bg-red-600 hover:bg-red-500 text-white font-black rounded-xl uppercase text-sm tracking-wider shadow-lg transition-colors"
          >
            ¡DESACTIVAR ALARMA!
          </button>
        </div>
      )}

      {/* 4. STANDARD ERROR 404 / WARNING */}
      {(activePopup.type === 'error' || activePopup.type === 'warning') && (
        <div className="w-full max-w-md bg-slate-900 border-2 border-red-500 rounded-2xl shadow-2xl p-6 text-slate-100 relative">
          <button
            onClick={onDismiss}
            className="absolute top-4 right-4 text-slate-400 hover:text-white"
          >
            <X size={20} />
          </button>

          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="text-red-500 flex-shrink-0" size={32} />
            <div>
              <h3 className="font-black text-lg text-red-400">{activePopup.title}</h3>
              <p className="text-xs text-slate-400">Mensaje de Emergencia del Sistema</p>
            </div>
          </div>

          <p className="text-sm text-slate-200 mb-6 leading-relaxed bg-slate-800/80 p-4 rounded-xl border border-slate-700">
            {activePopup.message}
          </p>

          <div className="flex gap-3">
            <button
              onClick={onDismiss}
              className="flex-1 py-3 bg-red-600 hover:bg-red-500 text-white font-black rounded-xl uppercase text-sm tracking-wider shadow-lg transition-colors"
            >
              {activePopup.confirmText || 'Aceptar e Ignorar'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
