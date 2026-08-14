export type GamePhase = 
  | 'normal'     // Clicks 1-5: Basic complaints
  | 'evasive'    // Clicks 6-12: Moves around dodging cursor
  | 'illusion'   // Clicks 13-20: Scale shift & decoy fake buttons
  | 'trap'       // Clicks 21-30: Fake popups, timer, screen flip
  | 'patience'   // Clicks 31-40: Hold for 5s, Green light red light, Don't move
  | 'chaos'      // Clicks 41-50+: Gravity mode, BSOD, CAPTCHA, Matrix
  | 'sandbox';   // 50+: Sandbox customization mode

export type Emotion = 
  | 'normal' 
  | 'sarcastic' 
  | 'panicked' 
  | 'angry' 
  | 'evil' 
  | 'crying' 
  | 'confident' 
  | 'suspicious';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name
  unlocked: boolean;
  unlockedAt?: string;
  category: 'clicks' | 'secret' | 'minigame' | 'patience';
  secret?: boolean;
}

export interface PlayerStats {
  totalClicks: number;
  maxClicks: number;
  dodgeClicks: number;
  holdSuccesses: number;
  fakeButtonsClicked: number;
  popupsDismissed: number;
  timeSpentSeconds: number;
  geminiCallsCount: number;
  unlockedAchievementsCount: number;
}

export interface DecoyButton {
  id: string;
  x: number; // percentage
  y: number; // percentage
  label: string;
  isReal: boolean;
}

export interface PopupAlert {
  id: string;
  title: string;
  message: string;
  type: 'error' | 'warning' | 'captcha' | 'bsod' | 'countdown';
  confirmText?: string;
  cancelText?: string;
  countdownSeconds?: number;
}
