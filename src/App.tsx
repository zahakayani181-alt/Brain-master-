import { useEffect, useState } from 'react';
import { LevelDefinition, ModalType, SaveState, Screen } from './types/game';
import { ALL_LEVELS, getLevelById } from './data/levels';
import { ACHIEVEMENTS } from './data/achievements';
import { THEMES, applyThemeVars } from './data/themes';
import { soundEngine } from './audio/soundEngine';
import {
  clearSave,
  getDailyRewardForDay,
  getTodayStr,
  loadSave,
  persistSave,
} from './utils/storage';
import { MainMenu } from './components/screens/MainMenu';
import { LevelSelect } from './components/screens/LevelSelect';
import { GameView } from './components/screens/GameView';
import { DailyModal } from './components/screens/DailyModal';
import { StatsModal } from './components/screens/StatsModal';
import { SettingsModal } from './components/screens/SettingsModal';

export default function App() {
  const [save, setSave] = useState<SaveState>(() => loadSave());
  const [screen, setScreen] = useState<Screen>('menu');
  const [modal, setModal] = useState<ModalType>(null);
  const [currentLevelId, setCurrentLevelId] = useState<number>(1);
  const [isDailyRun, setIsDailyRun] = useState(false);

  // Sync theme variables & audio settings whenever save changes
  useEffect(() => {
    persistSave(save);
    applyThemeVars(save.activeTheme);
    soundEngine.configure({
      soundOn: save.soundOn,
      musicOn: save.musicOn,
      hapticsOn: save.hapticsOn,
    });
  }, [save]);

  // Unlock Web Audio on first user interaction
  useEffect(() => {
    const unlock = () => {
      soundEngine.unlock();
      window.removeEventListener('pointerdown', unlock);
    };
    window.addEventListener('pointerdown', unlock);
    return () => window.removeEventListener('pointerdown', unlock);
  }, []);

  const currentLevel: LevelDefinition =
    getLevelById(currentLevelId) ?? ALL_LEVELS[0];

  const startLevel = (levelId: number, daily = false) => {
    soundEngine.playClick();
    setCurrentLevelId(levelId);
    setIsDailyRun(daily);
    setModal(null);
    setScreen('game');
  };

  const handlePlay = () => {
    const target = Math.min(100, Math.max(1, save.unlockedLevel));
    startLevel(target, false);
  };

  const handleUseHint = (): boolean => {
    if (save.hints <= 0) return false;
    setSave((prev) => ({
      ...prev,
      hints: Math.max(0, prev.hints - 1),
      totalHintsUsed: prev.totalHintsUsed + 1,
    }));
    return true;
  };

  const handleBuyHintWithCoins = (): boolean => {
    if (save.coins < 35) return false;
    setSave((prev) => ({
      ...prev,
      coins: prev.coins - 35,
      hints: prev.hints + 1,
    }));
    return true;
  };

  const handleCompleteLevel = (res: {
    stars: number;
    coinsEarned: number;
    hintsUsed: number;
    timeSec: number;
    firstTry: boolean;
    failedOnce: boolean;
  }) => {
    setSave((prev) => {
      const existing = prev.levelProgress[currentLevel.id];
      const nextStars = Math.max(existing?.stars ?? 0, res.stars);
      const nextBestTime =
        existing?.bestTimeSec && existing.bestTimeSec > 0
          ? Math.min(existing.bestTimeSec, res.timeSec)
          : res.timeSec;

      const cat = prev.categoryStats[currentLevel.type] ?? {
        played: 0,
        solved: 0,
        firstTry: 0,
        hintsUsed: 0,
      };

      const isNewSolve = !existing?.solved;
      const nextUnlocked =
        !currentLevel.isBonus && currentLevel.id < 100
          ? Math.max(prev.unlockedLevel, currentLevel.id + 1)
          : prev.unlockedLevel;

      const nextStreak = res.failedOnce ? 1 : prev.currentStreak + 1;

      return {
        ...prev,
        coins: Math.max(0, prev.coins + res.coinsEarned),
        hints: isDailyRun ? prev.hints + 1 : prev.hints,
        unlockedLevel: nextUnlocked,
        dailyChallengeDone: isDailyRun ? true : prev.dailyChallengeDone,
        currentStreak: nextStreak,
        bestStreak: Math.max(prev.bestStreak, nextStreak),
        totalSolved: prev.totalSolved + (isNewSolve ? 1 : 0),
        totalAttempts: prev.totalAttempts + (res.failedOnce ? 2 : 1),
        totalPlaySeconds: prev.totalPlaySeconds + res.timeSec,
        levelProgress: {
          ...prev.levelProgress,
          [currentLevel.id]: {
            solved: true,
            stars: nextStars,
            bestTimeSec: nextBestTime,
            attempts: (existing?.attempts ?? 0) + 1,
          },
        },
        categoryStats: {
          ...prev.categoryStats,
          [currentLevel.type]: {
            played: cat.played + 1,
            solved: cat.solved + (isNewSolve ? 1 : 0),
            firstTry: cat.firstTry + (res.firstTry ? 1 : 0),
            hintsUsed: cat.hintsUsed + res.hintsUsed,
          },
        },
      };
    });
  };

  const handleNextLevel = () => {
    const idx = ALL_LEVELS.findIndex((l) => l.id === currentLevel.id);
    const next = ALL_LEVELS[idx + 1];
    if (next) {
      startLevel(next.id, false);
    } else {
      setScreen('levels');
    }
  };

  const handleClaimDailyLogin = () => {
    if (save.claimedDailyLogin) return;
    soundEngine.playCoin();
    const reward = getDailyRewardForDay(save.dailyStreak);
    setSave((prev) => ({
      ...prev,
      coins: prev.coins + reward.coins,
      hints: prev.hints + reward.hints,
      claimedDailyLogin: true,
    }));
  };

  const handleClaimBonusJar = () => {
    const today = getTodayStr();
    if (save.bonusJarLastClaim === today) return;
    soundEngine.playCoin();
    setSave((prev) => ({
      ...prev,
      coins: prev.coins + 20,
      hints: prev.hints + 1,
      bonusJarLastClaim: today,
    }));
  };

  const handleClaimAchievement = (id: string) => {
    const ach = ACHIEVEMENTS.find((a) => a.id === id);
    if (!ach || save.claimedAchievements.includes(id)) return;
    soundEngine.playVictory();
    setSave((prev) => ({
      ...prev,
      coins: prev.coins + ach.coinReward,
      hints: prev.hints + ach.hintReward,
      claimedAchievements: [...prev.claimedAchievements, id],
    }));
  };

  const handleSelectOrBuyTheme = (themeId: string) => {
    const theme = THEMES.find((t) => t.id === themeId);
    if (!theme) return;
    if (save.ownedThemes.includes(themeId)) {
      soundEngine.playClick();
      setSave((prev) => ({ ...prev, activeTheme: themeId }));
    } else if (save.coins >= theme.cost) {
      soundEngine.playUnlock();
      setSave((prev) => ({
        ...prev,
        coins: prev.coins - theme.cost,
        ownedThemes: [...prev.ownedThemes, themeId],
        activeTheme: themeId,
      }));
    } else {
      soundEngine.playWrong();
    }
  };

  const hasClaimableDaily = !save.claimedDailyLogin || save.bonusJarLastClaim !== getTodayStr();
  const hasClaimableAchievement = ACHIEVEMENTS.some(
    (a) => !save.claimedAchievements.includes(a.id) && a.metric(save) >= a.target
  );

  const hasNextLevel = (() => {
    const idx = ALL_LEVELS.findIndex((l) => l.id === currentLevel.id);
    return idx >= 0 && idx < ALL_LEVELS.length - 1 && !ALL_LEVELS[idx + 1].isBonus;
  })();

  return (
    <div className="w-full h-[100dvh] flex items-center justify-center overflow-hidden bg-[var(--bm-bg-outer)]">
      {/* Portrait 9:16 mobile game container (edge-to-edge on phones, crisp floating frame on desktop) */}
      <main className="bm-shell-frame relative w-full h-full sm:w-[412px] sm:h-[min(860px,96dvh)] sm:rounded-[2.4rem] overflow-hidden flex flex-col">
        {screen === 'menu' && (
          <MainMenu
            save={save}
            onPlay={handlePlay}
            onLevels={() => {
              soundEngine.playClick();
              setScreen('levels');
            }}
            onOpenDaily={() => {
              soundEngine.playClick();
              setModal('daily');
            }}
            onOpenStats={() => {
              soundEngine.playClick();
              setModal('stats');
            }}
            onOpenSettings={() => {
              soundEngine.playClick();
              setModal('settings');
            }}
            onToggleSound={() => {
              soundEngine.playClick();
              setSave((prev) => ({ ...prev, soundOn: !prev.soundOn }));
            }}
            hasClaimableDaily={hasClaimableDaily}
            hasClaimableAchievement={hasClaimableAchievement}
          />
        )}

        {screen === 'levels' && (
          <LevelSelect
            save={save}
            onSelectLevel={(lvl) => startLevel(lvl.id, false)}
            onBack={() => {
              soundEngine.playClick();
              setScreen('menu');
            }}
          />
        )}

        {screen === 'game' && (
          <GameView
            level={currentLevel}
            isDaily={isDailyRun}
            save={save}
            hasNextLevel={hasNextLevel}
            onBack={() => {
              soundEngine.playClick();
              setScreen(isDailyRun ? 'menu' : 'levels');
            }}
            onUseHint={handleUseHint}
            onBuyHintWithCoins={handleBuyHintWithCoins}
            onComplete={handleCompleteLevel}
            onNextLevel={handleNextLevel}
          />
        )}

        {modal === 'daily' && (
          <DailyModal
            save={save}
            onClose={() => setModal(null)}
            onClaimDailyLogin={handleClaimDailyLogin}
            onStartDailyChallenge={(lvlId) => startLevel(lvlId, true)}
            onClaimBonusJar={handleClaimBonusJar}
          />
        )}

        {modal === 'stats' && (
          <StatsModal
            save={save}
            onClose={() => setModal(null)}
            onClaimAchievement={handleClaimAchievement}
          />
        )}

        {modal === 'settings' && (
          <SettingsModal
            save={save}
            onClose={() => setModal(null)}
            onToggleSetting={(key) => {
              soundEngine.playClick();
              setSave((prev) => ({ ...prev, [key]: !prev[key] }));
            }}
            onSelectOrBuyTheme={handleSelectOrBuyTheme}
            onResetProgress={() => {
              soundEngine.playClick();
              const fresh = clearSave();
              setSave(fresh);
              setScreen('menu');
            }}
          />
        )}
      </main>
    </div>
  );
}
