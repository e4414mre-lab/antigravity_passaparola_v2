import React from 'react';
import { QuestionStatus, Letter } from '../domain/types';

type ScoreBoardProps = {
  statuses: Record<Letter, QuestionStatus>;
  timeLeft: number;
  timeLimit: number;
  score: number;
  teamScores: { teamA: number; teamB: number };
  isTeamMode: boolean;
  teamNames: { teamA: string; teamB: string };
  isPaused: boolean;
  soundEnabled: boolean;
  onTogglePause: () => void;
  onToggleSound: () => void;
};

export const ScoreBoard: React.FC<ScoreBoardProps> = ({
  statuses,
  timeLeft,
  timeLimit,
  score,
  teamScores,
  isTeamMode,
  teamNames,
  isPaused,
  soundEnabled,
  onTogglePause,
  onToggleSound,
}) => {
  // Count statuses
  const counts = Object.values(statuses).reduce(
    (acc, status) => {
      if (status === 'correct') acc.correct++;
      else if (status === 'wrong') acc.wrong++;
      else if (status === 'pass') acc.pass++;
      else if (status === 'pending') acc.pending++;
      return acc;
    },
    { correct: 0, wrong: 0, pass: 0, pending: 0 }
  );

  const formatTime = (seconds: number) => {
    if (timeLimit === 0) return 'Süresiz';
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const isCriticalTime = timeLimit > 0 && timeLeft <= 10;

  return (
    <div style={styles.container}>
      {/* Time and Controls */}
      <div style={styles.section}>
        <div style={{
          ...styles.timerBox,
          color: isCriticalTime ? 'var(--color-wrong)' : 'var(--color-text-light)',
          borderColor: isCriticalTime ? 'var(--color-wrong)' : 'rgba(255,255,255,0.2)'
        }}>
          <span style={styles.label}>SÜRE</span>
          <span style={styles.timeValue}>{formatTime(timeLeft)}</span>
        </div>
        <button
          onClick={onTogglePause}
          style={{ ...styles.controlBtn, backgroundColor: isPaused ? 'var(--color-correct)' : 'rgba(255,255,255,0.1)' }}
          aria-label={isPaused ? "Oyunu Devam Ettir" : "Oyunu Duraklat"}
        >
          {isPaused ? '▶ Başlat' : '⏸ Duraklat'}
        </button>
        <button
          onClick={onToggleSound}
          style={{ ...styles.controlBtn, backgroundColor: 'rgba(255,255,255,0.1)' }}
          aria-label={soundEnabled ? "Sesi Kapat" : "Sesi Aç"}
        >
          {soundEnabled ? '🔊 Ses Açık' : '🔇 Sessiz'}
        </button>
      </div>

      {/* Score and Stats */}
      <div style={styles.sectionRight}>
        {isTeamMode ? (
          <div style={styles.teamScoresContainer}>
            <div style={{ ...styles.teamBox, borderLeft: '4px solid var(--color-accent)' }}>
              <span style={styles.teamName}>{teamNames.teamA || 'Takım A'}</span>
              <span style={styles.teamScoreVal}>{teamScores.teamA} Puan</span>
            </div>
            <div style={{ ...styles.teamBox, borderLeft: '4px solid #1f4e79' }}>
              <span style={styles.teamName}>{teamNames.teamB || 'Takım B'}</span>
              <span style={styles.teamScoreVal}>{teamScores.teamB} Puan</span>
            </div>
          </div>
        ) : (
          <div style={styles.scoreBox}>
            <span style={styles.label}>TOPLAM PUAN</span>
            <span style={styles.scoreValue}>{score}</span>
          </div>
        )}

        <div style={styles.statsRow}>
          <div style={{ ...styles.statItem, color: 'var(--color-correct)' }}>
            <span style={styles.statDot} className="correct-dot" />
            <span>{counts.correct} Doğru</span>
          </div>
          <div style={{ ...styles.statItem, color: 'var(--color-wrong)' }}>
            <span style={styles.statDot} className="wrong-dot" />
            <span>{counts.wrong} Yanlış</span>
          </div>
          <div style={{ ...styles.statItem, color: 'var(--color-pass)' }}>
            <span style={styles.statDot} className="pass-dot" />
            <span>{counts.pass} Pas</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 'var(--space-md) var(--space-lg)',
    backgroundColor: 'rgba(16, 42, 67, 0.6)',
    borderRadius: 'var(--border-radius)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    width: '100%',
    flexWrap: 'wrap',
    gap: 'var(--space-md)',
  },
  section: {
    display: 'flex',
    alignItems: 'center',
    gap: 'var(--space-md)',
  },
  sectionRight: {
    display: 'flex',
    alignItems: 'center',
    gap: 'var(--space-xl)',
    flexWrap: 'wrap',
  },
  timerBox: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: 'var(--space-xs) var(--space-md)',
    borderRadius: '8px',
    border: '1px solid rgba(255,255,255,0.2)',
    backgroundColor: 'rgba(0,0,0,0.2)',
    minWidth: '100px',
  },
  label: {
    fontSize: '0.75rem',
    fontWeight: 'bold',
    opacity: 0.8,
    letterSpacing: '1px',
  },
  timeValue: {
    fontSize: 'var(--font-size-xl)',
    fontWeight: 'bold',
  },
  controlBtn: {
    border: 'none',
    padding: '10px 16px',
    borderRadius: 'var(--border-radius)',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '0.9rem',
    transition: 'background-color var(--transition-fast)',
    color: '#ffffff',
  },
  scoreBox: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: 'var(--space-xs) var(--space-md)',
    borderRadius: '8px',
    backgroundColor: 'rgba(212, 167, 44, 0.1)',
    border: '1px solid var(--color-accent)',
    minWidth: '120px',
  },
  scoreValue: {
    fontSize: 'var(--font-size-xl)',
    fontWeight: 'bold',
    color: 'var(--color-accent)',
  },
  teamScoresContainer: {
    display: 'flex',
    gap: 'var(--space-md)',
  },
  teamBox: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    padding: '4px 12px',
    borderRadius: '4px',
    display: 'flex',
    flexDirection: 'column',
  },
  teamName: {
    fontSize: '0.75rem',
    fontWeight: 'bold',
    opacity: 0.8,
  },
  teamScoreVal: {
    fontSize: '1.1rem',
    fontWeight: 'bold',
  },
  statsRow: {
    display: 'flex',
    gap: 'var(--space-md)',
    fontSize: '1rem',
    fontWeight: 'bold',
  },
  statItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  statDot: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    display: 'inline-block',
  },
};
