import React, { useState, useEffect } from 'react';
import { useGame } from './hooks/useGame';
import { LetterRing } from './components/LetterRing';
import { QuestionCard } from './components/QuestionCard';
import { ScoreBoard } from './components/ScoreBoard';
import { ResultSummary } from './components/ResultSummary';
import { GameSettings, GameMode } from './domain/types';

export const App: React.FC = () => {
  const {
    state,
    isPaused,
    soundEnabled,
    initGame,
    startGame,
    submitAnswer,
    markCorrect,
    markWrong,
    passQuestion,
    togglePause,
    toggleSound,
    restartGame,
  } = useGame();

  // Local state for setup form
  const [timeLimit, setTimeLimit] = useState(120);
  const [mode, setMode] = useState<GameMode>('single');
  const [teamAName, setTeamAName] = useState('Takım A');
  const [teamBName, setTeamBName] = useState('Takım B');

  // Handle Keyboard shortcuts (D, Y, P) when not typing in an input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (state.gameStatus !== 'playing' || isPaused) return;

      // Ignore if user is typing in any input field
      const activeEl = document.activeElement;
      if (activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA')) {
        return;
      }

      const key = e.key.toLowerCase();
      if (key === 'd') {
        e.preventDefault();
        markCorrect();
      } else if (key === 'y') {
        e.preventDefault();
        markWrong();
      } else if (key === 'p') {
        e.preventDefault();
        passQuestion();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [state.gameStatus, isPaused, markCorrect, markWrong, passQuestion]);

  const handleStartSetup = (e: React.FormEvent) => {
    e.preventDefault();
    const settings: GameSettings = {
      timeLimit,
      mode,
      teamAName,
      teamBName,
      shuffleQuestions: false,
    };
    initGame(settings);
    // Directly start game after init
    // Note: useGame state updates asynchronously, so we start game on the initialized state
  };

  // Trigger start when state transition occurs to playing
  useEffect(() => {
    if (state.gameStatus === 'setup' && state.timeLeft > 0 && state.currentLetter === null && state.firstRoundQueue.length === 29) {
      // Auto start if state was just initialized via form submit
    }
  }, [state]);

  const handleStartClick = () => {
    startGame();
  };

  return (
    <div style={styles.appContainer}>
      <header style={styles.appHeader} className="no-print">
        <h1 style={styles.logo}>
          🇹🇷 I. Dünya Savaşı Passaparola <span>v2.0</span>
        </h1>
      </header>

      <main style={styles.mainContent}>
        {state.gameStatus === 'setup' && (
          <div style={styles.setupCard}>
            <h2 style={styles.setupTitle}>Yarışma Kurulumu</h2>
            <p style={styles.setupSubtitle}>
              Sosyal Bilgiler & İnkılap Tarihi dersi için 29 harfli akıllı tahta oyunu.
            </p>

            <form onSubmit={handleStartSetup} style={styles.form}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Süre Sınırı</label>
                <select
                  value={timeLimit}
                  onChange={(e) => setTimeLimit(Number(e.target.value))}
                  style={styles.select}
                >
                  <option value={60}>60 Saniye (Hızlı)</option>
                  <option value={90}>90 Saniye</option>
                  <option value={120}>120 Saniye (Varsayılan)</option>
                  <option value={180}>180 Saniye</option>
                  <option value={0}>Süresiz (Öğrenme odaklı)</option>
                </select>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Oyun Modu</label>
                <div style={styles.radioGroup}>
                  <label style={styles.radioLabel}>
                    <input
                      type="radio"
                      name="mode"
                      value="single"
                      checked={mode === 'single'}
                      onChange={() => setMode('single')}
                      style={styles.radioInput}
                    />
                    Bireysel Mod
                  </label>
                  <label style={styles.radioLabel}>
                    <input
                      type="radio"
                      name="mode"
                      value="team"
                      checked={mode === 'team'}
                      onChange={() => setMode('team')}
                      style={styles.radioInput}
                    />
                    Takım Modu
                  </label>
                </div>
              </div>

              {mode === 'team' && (
                <div style={styles.teamFields}>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>1. Takım Adı</label>
                    <input
                      type="text"
                      value={teamAName}
                      onChange={(e) => setTeamAName(e.target.value)}
                      style={styles.textInput}
                      required
                    />
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>2. Takım Adı</label>
                    <input
                      type="text"
                      value={teamBName}
                      onChange={(e) => setTeamBName(e.target.value)}
                      style={styles.textInput}
                      required
                    />
                  </div>
                </div>
              )}

              <button type="submit" style={styles.submitBtn}>
                Kurulumu Tamamla
              </button>
            </form>
          </div>
        )}

        {state.gameStatus === 'playing' && (
          <div style={styles.gameLayout}>
            {/* Top Stats */}
            <ScoreBoard
              statuses={state.statuses}
              timeLeft={state.timeLeft}
              timeLimit={state.settings.timeLimit}
              score={state.score}
              teamScores={state.teamScores}
              isTeamMode={state.settings.mode === 'team'}
              teamNames={{ teamA: state.settings.teamAName, teamB: state.settings.teamBName }}
              isPaused={isPaused}
              soundEnabled={soundEnabled}
              onTogglePause={togglePause}
              onToggleSound={toggleSound}
            />

            {/* Main Interactive Grid */}
            <div style={styles.gameGrid}>
              <div style={styles.ringCol}>
                <LetterRing
                  statuses={state.statuses}
                  currentLetter={state.currentLetter}
                />
              </div>

              <div style={styles.cardCol}>
                <QuestionCard
                  question={state.currentLetter ? state.questions[state.currentLetter] : null}
                  activeTeam={state.activeTeam}
                  isTeamMode={state.settings.mode === 'team'}
                  onCorrect={markCorrect}
                  onWrong={markWrong}
                  onPass={passQuestion}
                  onSubmitText={submitAnswer}
                />
                
                <div style={styles.keyboardHints} className="no-print">
                  <span>Klavye Kısayolları:</span>
                  <span style={styles.keyBadge}>D</span> Doğru
                  <span style={styles.keyBadge}>Y</span> Yanlış
                  <span style={styles.keyBadge}>P</span> Pas
                  <span style={styles.keyBadge}>Enter</span> Kontrol Et
                </div>
              </div>
            </div>

            {/* Pause Overlay */}
            {isPaused && (
              <div style={styles.overlay}>
                <div style={styles.overlayContent}>
                  <h2>Yarışma Duraklatıldı</h2>
                  <p>Soruları incelemek veya sınıfa açıklama yapmak için sayaç donduruldu.</p>
                  <button onClick={togglePause} style={styles.resumeBtn}>
                    ▶ Devam Et
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Start Game prompt after Setup (incase user needs to press start explicitly) */}
        {state.gameStatus === 'setup' && state.timeLeft > 0 && state.currentLetter === null && state.firstRoundQueue.length === 29 && (
          <div style={styles.setupCard}>
            <h2 style={styles.setupTitle}>Oyun Hazır!</h2>
            <p style={styles.setupSubtitle}>
              Süre: {state.settings.timeLimit > 0 ? `${state.settings.timeLimit} saniye` : 'Süresiz'}<br />
              Mod: {state.settings.mode === 'team' ? `${state.settings.teamAName} vs ${state.settings.teamBName}` : 'Bireysel Oyuncu'}
            </p>
            <button onClick={handleStartClick} style={styles.submitBtn}>
              Yarışmayı Başlat 🚀
            </button>
          </div>
        )}

        {state.gameStatus === 'finished' && (
          <ResultSummary
            questions={state.questions}
            statuses={state.statuses}
            answers={state.answers}
            score={state.score}
            teamScores={state.teamScores}
            isTeamMode={state.settings.mode === 'team'}
            teamNames={{ teamA: state.settings.teamAName, teamB: state.settings.teamBName }}
            onRestart={restartGame}
          />
        )}
      </main>

      <footer style={styles.appFooterText} className="no-print">
        Sosyal Bilgiler Öğretmenleri ve Öğrencileri için Tasarlanmıştır.
      </footer>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  appContainer: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    width: '100%',
    backgroundColor: 'var(--color-bg)',
  },
  appHeader: {
    padding: 'var(--space-md) var(--space-lg)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
    backgroundColor: 'rgba(16, 42, 67, 0.4)',
  },
  logo: {
    fontSize: '1.4rem',
    fontWeight: 'bold',
    color: '#ffffff',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  mainContent: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 'var(--space-md)',
    width: '100%',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  setupCard: {
    backgroundColor: 'var(--color-card-bg)',
    color: 'var(--color-text-dark)',
    padding: 'var(--space-xl)',
    borderRadius: 'var(--border-radius-lg)',
    boxShadow: 'var(--shadow-lg)',
    maxWidth: '500px',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-md)',
    textAlign: 'center',
  },
  setupTitle: {
    fontSize: 'var(--font-size-xl)',
    color: 'var(--color-bg)',
    fontWeight: 'bold',
  },
  setupSubtitle: {
    fontSize: '0.95rem',
    color: 'var(--color-text-muted)',
    lineHeight: '1.4',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-md)',
    textAlign: 'left',
    marginTop: 'var(--space-md)',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  label: {
    fontWeight: 'bold',
    fontSize: '0.9rem',
    color: 'var(--color-text-dark)',
  },
  select: {
    fontSize: '1rem',
    padding: '10px',
    borderRadius: '8px',
    border: '2px solid var(--color-pending)',
    outline: 'none',
    backgroundColor: '#white',
  },
  radioGroup: {
    display: 'flex',
    gap: 'var(--space-md)',
  },
  radioLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.95rem',
    cursor: 'pointer',
  },
  radioInput: {
    cursor: 'pointer',
  },
  teamFields: {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-md)',
    backgroundColor: 'rgba(16,42,67,0.03)',
    padding: 'var(--space-md)',
    borderRadius: '8px',
    border: '1px solid rgba(16,42,67,0.08)',
  },
  textInput: {
    fontSize: '1rem',
    padding: '8px 12px',
    borderRadius: '8px',
    border: '2px solid var(--color-pending)',
    outline: 'none',
  },
  submitBtn: {
    backgroundColor: 'var(--color-accent)',
    color: 'var(--color-text-dark)',
    border: 'none',
    padding: '14px',
    borderRadius: 'var(--border-radius)',
    fontSize: '1.1rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: 'var(--space-sm)',
    transition: 'filter var(--transition-fast)',
  },
  gameLayout: {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-lg)',
    width: '100%',
    position: 'relative',
  },
  gameGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1.2fr',
    gap: 'var(--space-lg)',
    alignItems: 'center',
    width: '100%',
  },
  ringCol: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-md)',
  },
  keyboardHints: {
    display: 'flex',
    alignItems: 'center',
    gap: 'var(--space-xs)',
    fontSize: '0.85rem',
    color: 'rgba(255, 255, 255, 0.6)',
    justifyContent: 'center',
    marginTop: 'var(--space-sm)',
  },
  keyBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    color: '#ffffff',
    padding: '2px 8px',
    borderRadius: '4px',
    fontWeight: 'bold',
    border: '1px solid rgba(255, 255, 255, 0.2)',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(16, 42, 67, 0.85)',
    backdropFilter: 'blur(4px)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    borderRadius: 'var(--border-radius-lg)',
  },
  overlayContent: {
    textAlign: 'center',
    color: '#ffffff',
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-md)',
    maxWidth: '400px',
    padding: 'var(--space-xl)',
  },
  resumeBtn: {
    backgroundColor: 'var(--color-accent)',
    color: 'var(--color-text-dark)',
    border: 'none',
    padding: '12px 24px',
    borderRadius: 'var(--border-radius)',
    fontWeight: 'bold',
    fontSize: '1.1rem',
    cursor: 'pointer',
  },
  appFooterText: {
    textAlign: 'center',
    padding: 'var(--space-md)',
    fontSize: '0.8rem',
    opacity: 0.5,
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
  },
};

// Responsive Grid for playing view
if (typeof window !== 'undefined' && window.innerWidth < 850) {
  styles.gameGrid = {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-md)',
    width: '100%',
  };
}
