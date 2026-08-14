import React, { useState, useEffect, useRef } from 'react';
import { GamePhase, Emotion, Achievement, PlayerStats, DecoyButton, PopupAlert } from './types';
import { INITIAL_ACHIEVEMENTS } from './data/achievements';
import { SCRIPTED_DIALOGUES, GENERIC_HIGH_CLICK_DIALOGUES } from './data/dialogues';
import { sound } from './lib/audio';
import { SpeechBubble } from './components/SpeechBubble';
import { GiantButton } from './components/GiantButton';
import { StatsPanel } from './components/StatsPanel';
import { AchievementsModal } from './components/AchievementsModal';
import { FakePopups } from './components/FakePopups';
import { SandboxMode } from './components/SandboxMode';
import { Trophy, Sparkles, Settings, Flame, ShieldAlert, RotateCcw } from 'lucide-react';

export default function App() {
  // LocalStorage Persistence Keys
  const STORAGE_KEY_CLICKS = 'useless_button_clicks';
  const STORAGE_KEY_MAX = 'useless_button_max_clicks';
  const STORAGE_KEY_ACHIEVEMENTS = 'useless_button_achievements';
  const STORAGE_KEY_STATS = 'useless_button_stats';
  const STORAGE_KEY_AI_MODE = 'useless_button_ai_mode';

  // State Declarations
  const [clickCount, setClickCount] = useState<number>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_CLICKS);
    return saved ? parseInt(saved, 10) : 0;
  });

  const [maxClicks, setMaxClicks] = useState<number>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_MAX);
    return saved ? parseInt(saved, 10) : 0;
  });

  const [isAiModeOn, setIsAiModeOn] = useState<boolean>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_AI_MODE);
    return saved !== null ? saved === 'true' : true;
  });

  const [isMuted, setIsMuted] = useState<boolean>(sound.getMuted());
  const [isAiThinking, setIsAiThinking] = useState(false);

  // Dialog & Emotion State
  const [dialogueText, setDialogueText] = useState<string>(
    "¡Hola humano! Soy EL BOTÓN INÚTIL. Por lo que más quieras en la vida... NO ME PRESIONES."
  );
  const [emotion, setEmotion] = useState<Emotion>('normal');
  const [buttonText, setButtonText] = useState<string>('NO ME PRESIONES');

  // Popup & Minigame States
  const [activePopup, setActivePopup] = useState<PopupAlert | null>(null);
  const [decoys, setDecoys] = useState<DecoyButton[]>([]);
  const [screenFlipped, setScreenFlipped] = useState(false);
  const [isGreenLight, setIsGreenLight] = useState(true);
  const [customColor, setCustomColor] = useState<string | undefined>(undefined);

  // Dynamic Random Chaos States
  const [isEvasiveActive, setIsEvasiveActive] = useState<boolean>(false);
  const [isSpinning, setIsSpinning] = useState<boolean>(false);
  const [buttonScale, setButtonScale] = useState<number>(1.0);

  // Modals Open State
  const [isAchievementsOpen, setIsAchievementsOpen] = useState(false);
  const [isSandboxOpen, setIsSandboxOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Achievements & Stats
  const [achievements, setAchievements] = useState<Achievement[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_ACHIEVEMENTS);
    if (saved) {
      try {
        const parsed: Achievement[] = JSON.parse(saved);
        return INITIAL_ACHIEVEMENTS.map((item) => {
          const match = parsed.find((p) => p.id === item.id);
          return match ? { ...item, unlocked: match.unlocked } : item;
        });
      } catch (e) {
        return INITIAL_ACHIEVEMENTS;
      }
    }
    return INITIAL_ACHIEVEMENTS;
  });

  const [stats, setStats] = useState<PlayerStats>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_STATS);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return {
      totalClicks: 0,
      maxClicks: 0,
      dodgeClicks: 0,
      holdSuccesses: 0,
      fakeButtonsClicked: 0,
      popupsDismissed: 0,
      timeSpentSeconds: 0,
      geminiCallsCount: 0,
      unlockedAchievementsCount: 0,
    };
  });

  // Calculate Anger Level (0% to 100%)
  const angerLevel = Math.min(100, Math.floor((clickCount / 50) * 100));

  // Determine current Game Phase
  const getPhase = (): GamePhase => {
    if (clickCount >= 50) return 'sandbox';
    if (clickCount >= 41) return 'chaos';
    if (clickCount >= 31) return 'patience';
    if (clickCount >= 21) return 'trap';
    if (clickCount >= 13) return 'illusion';
    if (clickCount >= 6) return 'evasive';
    return 'normal';
  };

  const phase = getPhase();

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_CLICKS, clickCount.toString());
    if (clickCount > maxClicks) {
      setMaxClicks(clickCount);
      localStorage.setItem(STORAGE_KEY_MAX, clickCount.toString());
    }
  }, [clickCount, maxClicks]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_ACHIEVEMENTS, JSON.stringify(achievements));
  }, [achievements]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_STATS, JSON.stringify(stats));
  }, [stats]);

  // Toast Timer Cleanup
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  // Unlock Achievement Helper
  const unlockAchievement = (id: string) => {
    setAchievements((prev) => {
      const target = prev.find((a) => a.id === id);
      if (target && !target.unlocked) {
        sound.playFanfare();
        setToastMessage(`🏆 ¡LOGRO DESBLOQUEADO: ${target.title}!`);
        return prev.map((a) => (a.id === id ? { ...a, unlocked: true } : a));
      }
      return prev;
    });
  };

  // Generate Decoy Fake Buttons for Illusion Phase
  const generateDecoys = () => {
    const count = 4;
    const newDecoys: DecoyButton[] = [];
    const labels = ['PRESIONA AQUÍ', 'NO, YO SOY', 'FALSO', '¡EL DE ALLÁ!', '¡CLICK!'];

    for (let i = 0; i < count; i++) {
      newDecoys.push({
        id: `decoy-${Date.now()}-${i}`,
        x: Math.floor(Math.random() * 70) + 15, // 15% to 85%
        y: Math.floor(Math.random() * 60) + 20, // 20% to 80%
        label: labels[i % labels.length],
        isReal: false,
      });
    }
    setDecoys(newDecoys);
  };

  // Trigger Gemini AI Narrator
  const fetchGeminiResponse = async (newClickCount: number, actionName: string = 'clic') => {
    if (!isAiModeOn) return;

    setIsAiThinking(true);
    try {
      const response = await fetch('/api/gemini/button-react', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clickCount: newClickCount,
          angerLevel,
          phase,
          lastAction: actionName,
          playerStats: stats,
        }),
      });

      const data = await response.json();
      setIsAiThinking(false);

      if (data.success && data.data) {
        if (data.data.dialogue) setDialogueText(data.data.dialogue);
        if (data.data.emotion) setEmotion(data.data.emotion);
        if (data.data.buttonText) setButtonText(data.data.buttonText);
        unlockAchievement('conector_ia');
      } else {
        // Fallback to scripted dialogue
        applyScriptedDialogue(newClickCount);
      }
    } catch (err) {
      console.warn('Gemini API fetch error, falling back to script:', err);
      setIsAiThinking(false);
      applyScriptedDialogue(newClickCount);
    }
  };

  // Fallback Scripted Dialogue
  const applyScriptedDialogue = (clicks: number) => {
    if (SCRIPTED_DIALOGUES[clicks]) {
      const script = SCRIPTED_DIALOGUES[clicks];
      setDialogueText(script.dialogue);
      setEmotion(script.emotion);
      if (script.buttonText) setButtonText(script.buttonText);
    } else {
      const randomIdx = Math.floor(Math.random() * GENERIC_HIGH_CLICK_DIALOGUES.length);
      const script = GENERIC_HIGH_CLICK_DIALOGUES[randomIdx];
      setDialogueText(script.dialogue);
      setEmotion(script.emotion);
      if (script.buttonText) setButtonText(script.buttonText);
    }
  };

  // Trigger Random Unpredictable Chaos Events on Clicks
  const triggerRandomChaos = (currentClick: number) => {
    // 1. Dodging / Evasive Jump Activation (50% chance on any click to enable dodge)
    const shouldDodge = Math.random() < 0.5;
    setIsEvasiveActive(shouldDodge);

    // 2. Spinning Animation (25% chance)
    if (Math.random() < 0.25) {
      setIsSpinning(true);
      setTimeout(() => setIsSpinning(false), 700);
    } else {
      setIsSpinning(false);
    }

    // 3. Dynamic Button Scale (25% chance)
    if (Math.random() < 0.25) {
      const newScale = Math.random() > 0.5 ? 1.3 : 0.7;
      setButtonScale(newScale);
    } else {
      setButtonScale(1.0);
    }

    // 4. Decoy Floating Buttons (25% chance)
    if (Math.random() < 0.25) {
      generateDecoys();
      unlockAchievement('detector_ilusiones');
    } else if (Math.random() < 0.35) {
      setDecoys([]);
    }

    // 5. Screen Flip Effect (12% chance)
    if (Math.random() < 0.12) {
      setScreenFlipped((prev) => !prev);
      unlockAchievement('de_cabeza');
    }

    // 6. Random Funny Fake Popups (20% chance if no active popup)
    if (!activePopup && Math.random() < 0.20) {
      const popupOptions: PopupAlert[] = [
        {
          id: `pop-404-${Date.now()}`,
          title: 'ERROR 404: Paciencia Agotada',
          message: '¡Atención! El botón está sufriendo un micro-colapso cibernético.',
          type: 'error',
          confirmText: 'Entendido y Continuar',
        },
        {
          id: `pop-count-${Date.now()}`,
          title: 'Autodestrucción Ficticia',
          message: 'Autodestrucción iniciada en tu dispositivo.',
          type: 'countdown',
        },
        {
          id: `pop-bsod-${Date.now()}`,
          title: 'BSoD: PANTALLA AZUL FALSA',
          message: 'CRASH TOTAL DEL BOTÓN',
          type: 'bsod',
        },
        {
          id: `pop-captcha-${Date.now()}`,
          title: 'CAPTCHA DE SEGURIDAD',
          message: 'Verificación Humana Requerida',
          type: 'captcha',
        },
      ];
      const randomPop = popupOptions[Math.floor(Math.random() * popupOptions.length)];
      setActivePopup(randomPop);
    }
  };

  // Handle Main Click Action
  const handleButtonClick = (e?: React.MouseEvent | React.TouchEvent) => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    setStats((prev) => ({
      ...prev,
      totalClicks: prev.totalClicks + 1,
      maxClicks: Math.max(prev.maxClicks, newCount),
    }));

    // Audio click sound with variable pitch
    sound.playClick(1.0 + (newCount % 10) * 0.05);

    // Achievements Check by click thresholds
    if (newCount >= 1) unlockAchievement('rebelde');
    if (newCount >= 10) unlockAchievement('persistente');
    if (newCount >= 25) unlockAchievement('bravucon');
    if (newCount >= 50) unlockAchievement('paciencia_hierro');
    if (newCount >= 100) unlockAchievement('centenario');

    // Trigger random unpredictable chaos events immediately on every click!
    triggerRandomChaos(newCount);

    // Instantly set local dialogue for zero-latency UI response
    applyScriptedDialogue(newCount);

    // If Gemini AI Narrator is active, fetch AI response asynchronously
    if (isAiModeOn) {
      fetchGeminiResponse(newCount, 'clic directo');
    }
  };

  // Handle Dodge Jump
  const handleDodge = () => {
    sound.playBoing();
    setStats((prev) => ({ ...prev, dodgeClicks: prev.dodgeClicks + 1 }));

    if (stats.dodgeClicks + 1 >= 3) {
      unlockAchievement('ninjas_reflejos');
    }
  };

  // Handle Decoy Click
  const handleDecoyClick = (decoyId: string) => {
    sound.playPop();
    setStats((prev) => ({ ...prev, fakeButtonsClicked: prev.fakeButtonsClicked + 1 }));
    unlockAchievement('victima_falsa');

    setDialogueText('¡JAJAJA! ¡Ese era un botón falso de plástico barato!');
    setEmotion('evil');

    // Remove clicked decoy
    setDecoys((prev) => prev.filter((d) => d.id !== decoyId));
  };

  // Handle 5-second Hold Complete
  const handleHoldComplete = () => {
    sound.playFanfare();
    setStats((prev) => ({ ...prev, holdSuccesses: prev.holdSuccesses + 1 }));
    unlockAchievement('zen_master');

    const newCount = clickCount + 3; // Bonus clicks for hold requirement
    setClickCount(newCount);

    setDialogueText('¡IMPOSIBLE! Mantuviste presionado durante 5 segundos sin pestañear. ¡Mis respetos!');
    setEmotion('panicked');
    setButtonText('¡ERES UN CRACK!');
  };

  // Toggle Mute
  const handleToggleMute = () => {
    const muted = sound.toggleMute();
    setIsMuted(muted);
    unlockAchievement('mudo_voluntario');
  };

  // Toggle Gemini AI Mode
  const handleToggleAiMode = () => {
    setIsAiModeOn((prev) => {
      const next = !prev;
      localStorage.setItem(STORAGE_KEY_AI_MODE, String(next));
      if (next) unlockAchievement('conector_ia');
      return next;
    });
  };

  // Reset Game Progress
  const handleResetGame = () => {
    setClickCount(0);
    setMaxClicks(0);
    setDialogueText('¡Hola humano! He olvidado todo lo que pasó. Por favor... NO ME PRESIONES.');
    setEmotion('normal');
    setButtonText('NO ME PRESIONES');
    setDecoys([]);
    setScreenFlipped(false);
  };

  // Background gradient based on anger & phase
  const getDynamicBgClass = () => {
    if (phase === 'chaos' || phase === 'sandbox') {
      return 'from-slate-950 via-emerald-950 to-black';
    }
    if (angerLevel >= 80) {
      return 'from-slate-950 via-red-950 to-slate-900';
    } else if (angerLevel >= 50) {
      return 'from-slate-950 via-purple-950 to-slate-900';
    } else if (angerLevel >= 25) {
      return 'from-slate-950 via-indigo-950 to-slate-900';
    }
    return 'from-slate-950 via-slate-900 to-black';
  };

  return (
    <div
      className={`min-h-screen bg-gradient-to-b ${getDynamicBgClass()} text-white flex flex-col justify-between p-4 transition-all duration-700 overflow-x-hidden relative ${
        screenFlipped ? 'rotate-180' : ''
      }`}
    >
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-amber-500 text-slate-950 font-black px-6 py-3 rounded-2xl shadow-2xl border-2 border-yellow-300 animate-bounce flex items-center gap-2">
          <Trophy size={20} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Header / Stats & Control Bar */}
      <header className="w-full z-20">
        <StatsPanel
          clickCount={clickCount}
          maxClicks={maxClicks}
          angerLevel={angerLevel}
          phase={phase}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
          isAiModeOn={isAiModeOn}
          onToggleAiMode={handleToggleAiMode}
          unlockedAchievementsCount={achievements.filter((a) => a.unlocked).length}
          totalAchievementsCount={achievements.length}
          onOpenAchievements={() => setIsAchievementsOpen(true)}
          onResetGame={handleResetGame}
        />
      </header>

      {/* Main Play Area */}
      <main className="flex-1 flex flex-col items-center justify-center my-4 relative z-10">
        {/* Narrative Speech Bubble */}
        <SpeechBubble
          text={dialogueText}
          emotion={emotion}
          isAiThinking={isAiThinking}
          isAiModeOn={isAiModeOn}
        />

        {/* Center Interactive Giant 3D Button */}
        <GiantButton
          buttonText={buttonText}
          phase={phase}
          angerLevel={angerLevel}
          onClick={handleButtonClick}
          onDodge={handleDodge}
          onHoldComplete={handleHoldComplete}
          onHoldPulse={(p) => sound.playHoldPulse(p)}
          onDecoyClick={handleDecoyClick}
          decoys={decoys}
          isHoldingActive={phase === 'patience'}
          isGreenLight={isGreenLight}
          isEvasiveActive={isEvasiveActive}
          isSpinning={isSpinning}
          buttonScale={buttonScale}
          customColor={customColor}
        />

        {/* Sandbox Unlock Button Banner if click >= 50 */}
        {clickCount >= 50 && (
          <button
            onClick={() => setIsSandboxOpen(true)}
            className="mt-4 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-2xl shadow-xl flex items-center gap-2 uppercase tracking-wider text-sm transition-transform hover:scale-105 border border-emerald-400 animate-pulse"
          >
            <Settings size={18} /> Abrir Modo Sandbox Infinito
          </button>
        )}
      </main>

      {/* Footer Branding & Tips */}
      <footer className="w-full text-center py-2 text-xs text-slate-500 z-10 flex flex-col sm:flex-row items-center justify-between max-w-4xl mx-auto border-t border-slate-800/80 pt-3">
        <span className="font-bold text-slate-400">
          🎮 EL BOTÓN INÚTIL: La Prueba de Paciencia
        </span>
        <span className="text-slate-500 mt-1 sm:mt-0">
          Usa tu ratón o pantalla táctil • {clickCount} Clics acumulados
        </span>
      </footer>

      {/* Modals & Popups */}
      <AchievementsModal
        isOpen={isAchievementsOpen}
        onClose={() => setIsAchievementsOpen(false)}
        achievements={achievements}
        stats={stats}
        onResetStats={handleResetGame}
      />

      <FakePopups
        activePopup={activePopup}
        onDismiss={() => {
          setActivePopup(null);
          setStats((prev) => ({ ...prev, popupsDismissed: prev.popupsDismissed + 1 }));
          unlockAchievement('hackerman');
        }}
        onCaptchaSuccess={() => {
          setActivePopup(null);
          unlockAchievement('soberano_matrix');
          setDialogueText('¡Inacreditable! Verificaste que eres un humano persistente.');
          setEmotion('panicked');
        }}
      />

      <SandboxMode
        isOpen={isSandboxOpen}
        onClose={() => setIsSandboxOpen(false)}
        onSetPhase={(p) => {
          setDialogueText(`Fase forzada a: ${p}`);
          setEmotion('evil');
        }}
        onCustomTextChange={(txt) => setButtonText(txt)}
        onTriggerPopup={(pop) => setActivePopup(pop)}
        onSetCustomColor={(col) => setCustomColor(col)}
      />
    </div>
  );
}
