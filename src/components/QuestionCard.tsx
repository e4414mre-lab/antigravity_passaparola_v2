import React, { useState, useEffect, useRef } from 'react';
import { Question } from '../domain/types';

type QuestionCardProps = {
  question: Question | null;
  activeTeam: 'teamA' | 'teamB';
  isTeamMode: boolean;
  onCorrect: () => void;
  onWrong: () => void;
  onPass: () => void;
  onSubmitText: (text: string) => void;
};

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  activeTeam,
  isTeamMode,
  onCorrect,
  onWrong,
  onPass,
  onSubmitText,
}) => {
  const [answerInput, setAnswerInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-focus input when question changes
  useEffect(() => {
    setAnswerInput('');
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [question?.id]);

  if (!question) {
    return (
      <div style={styles.cardEmpty}>
        <p>Aktif soru bulunmuyor.</p>
      </div>
    );
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (answerInput.trim() !== '') {
      onSubmitText(answerInput);
      setAnswerInput('');
    }
  };

  const clueText = question.clueMode === 'startsWith' 
    ? `"${question.letter}" Harfi İle Başlar` 
    : `İçinde "${question.letter}" Harfi Geçer`;

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <span style={styles.clueBadge}>{clueText}</span>
        {isTeamMode && (
          <span style={{
            ...styles.teamBadge,
            backgroundColor: activeTeam === 'teamA' ? 'var(--color-bg)' : '#1f4e79'
          }}>
            Sıradaki Takım: {activeTeam === 'teamA' ? 'Takım A' : 'Takım B'}
          </span>
        )}
      </div>

      <h2 style={styles.prompt}>{question.prompt}</h2>

      <form onSubmit={handleFormSubmit} style={styles.form}>
        <input
          ref={inputRef}
          type="text"
          value={answerInput}
          onChange={(e) => setAnswerInput(e.target.value)}
          placeholder="Cevabınızı buraya yazın veya butonları kullanın..."
          style={styles.input}
          aria-label="Cevap Giriş Kutusu"
        />

        <div style={styles.buttonRow}>
          <button
            type="submit"
            style={{ ...styles.button, ...styles.buttonSubmit }}
            disabled={!answerInput.trim()}
          >
            Kontrol Et (Enter)
          </button>
          
          <button
            type="button"
            onClick={onPass}
            style={{ ...styles.button, ...styles.buttonPass }}
          >
            Pas (P)
          </button>
          
          <button
            type="button"
            onClick={onCorrect}
            style={{ ...styles.button, ...styles.buttonCorrect }}
          >
            Doğru (D)
          </button>
          
          <button
            type="button"
            onClick={onWrong}
            style={{ ...styles.button, ...styles.buttonWrong }}
          >
            Yanlış (Y)
          </button>
        </div>
      </form>

      <div style={styles.categoryFooter}>
        Kategori: <strong style={{ textTransform: 'capitalize' }}>{question.category}</strong>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  card: {
    backgroundColor: 'var(--color-card-bg)',
    color: 'var(--color-text-dark)',
    padding: 'var(--space-xl)',
    borderRadius: 'var(--border-radius-lg)',
    boxShadow: 'var(--shadow-lg)',
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-lg)',
    width: '100%',
    margin: '0 auto',
    minHeight: '320px',
    justifyContent: 'space-between',
    border: '1px solid rgba(16, 42, 67, 0.1)',
  },
  cardEmpty: {
    backgroundColor: 'var(--color-card-bg)',
    color: 'var(--color-text-dark)',
    padding: 'var(--space-xl)',
    borderRadius: 'var(--border-radius-lg)',
    textAlign: 'center',
    fontSize: 'var(--font-size-xl)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 'var(--space-sm)',
  },
  clueBadge: {
    backgroundColor: 'var(--color-accent)',
    color: 'var(--color-text-dark)',
    padding: 'var(--space-xs) var(--space-md)',
    borderRadius: '20px',
    fontWeight: 'bold',
    fontSize: '0.9rem',
    letterSpacing: '0.5px',
  },
  teamBadge: {
    color: 'var(--color-text-light)',
    padding: 'var(--space-xs) var(--space-md)',
    borderRadius: '20px',
    fontWeight: 'bold',
    fontSize: '0.9rem',
  },
  prompt: {
    fontSize: 'var(--font-size-title)',
    fontWeight: 'bold',
    lineHeight: '1.4',
    margin: 'var(--space-md) 0',
    color: 'var(--color-text-dark)',
    textAlign: 'center',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-md)',
  },
  input: {
    fontSize: 'var(--font-size-xl)',
    padding: 'var(--space-md)',
    borderRadius: 'var(--border-radius)',
    border: '2px solid var(--color-pending)',
    backgroundColor: '#ffffff',
    color: 'var(--color-text-dark)',
    width: '100%',
    textAlign: 'center',
    outline: 'none',
    transition: 'border-color var(--transition-fast)',
  },
  buttonRow: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr 1fr 1fr',
    gap: 'var(--space-sm)',
    width: '100%',
  },
  button: {
    fontSize: 'var(--font-size-lg)',
    fontWeight: 'bold',
    padding: 'var(--space-md)',
    border: 'none',
    borderRadius: 'var(--border-radius)',
    cursor: 'pointer',
    color: 'var(--color-text-light)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    transition: 'transform var(--transition-fast), filter var(--transition-fast)',
    minHeight: '52px',
  },
  buttonSubmit: {
    backgroundColor: 'var(--color-bg)',
  },
  buttonPass: {
    backgroundColor: 'var(--color-pass)',
    color: 'var(--color-text-dark)',
  },
  buttonCorrect: {
    backgroundColor: 'var(--color-correct)',
  },
  buttonWrong: {
    backgroundColor: 'var(--color-wrong)',
  },
  categoryFooter: {
    fontSize: '0.9rem',
    color: 'var(--color-text-muted)',
    borderTop: '1px solid rgba(16, 42, 67, 0.08)',
    paddingTop: 'var(--space-sm)',
    textAlign: 'right',
  },
};

// Responsive adjusts via JavaScript / CSS integration if needed
// Buttons row on smaller screens can wrap
if (typeof window !== 'undefined' && window.innerWidth < 600) {
  styles.buttonRow = {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-xs)',
    width: '100%',
  };
}
