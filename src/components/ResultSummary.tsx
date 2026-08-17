import React, { useState } from 'react';
import { Question, Letter, QuestionStatus } from '../domain/types';
import { lettersList } from '../data/questions';

type ResultSummaryProps = {
  questions: Record<Letter, Question>;
  statuses: Record<Letter, QuestionStatus>;
  answers: Record<Letter, string>;
  score: number;
  teamScores: { teamA: number; teamB: number };
  isTeamMode: boolean;
  teamNames: { teamA: string; teamB: string };
  onRestart: () => void;
};

export const ResultSummary: React.FC<ResultSummaryProps> = ({
  questions,
  statuses,
  answers,
  score,
  teamScores,
  isTeamMode,
  teamNames,
  onRestart,
}) => {
  const [filterMode, setFilterMode] = useState<'all' | 'wrong' | 'correct' | 'pass'>('all');

  const total = lettersList.length; // 29
  const counts = Object.values(statuses).reduce(
    (acc, status) => {
      if (status === 'correct') acc.correct++;
      else if (status === 'wrong') acc.wrong++;
      else if (status === 'pass') acc.pass++;
      return acc;
    },
    { correct: 0, wrong: 0, pass: 0 }
  );

  const successPercent = Math.round((counts.correct / total) * 100);

  // Pedagogy evaluation
  const getPedagogicalFeedback = (percent: number) => {
    if (percent >= 80) {
      return {
        title: "Tebrikler! Kazanım Büyük Ölçüde Edinilmiş 🌟",
        desc: "Sınıfınız I. Dünya Savaşı konusuna son derece hakim. Başarı düzeyiniz mükemmel!",
        color: "var(--color-correct)"
      };
    } else if (percent >= 60) {
      return {
        title: "İyi Başlangıç! Kısa Tekrar Gerekli 📚",
        desc: "Temel kavramlar öğrenilmiş ancak bazı cephe ve antlaşmalarda küçük eksikler var. Kısa bir soru-cevap tekrarı faydalı olacaktır.",
        color: "var(--color-accent)"
      };
    } else if (percent >= 40) {
      return {
        title: "Hedefli Tekrar Gerekli ⚠️",
        desc: "Cepheler ve bloklar bazında eksikler göze çarpıyor. Harita ve neden-sonuç tablolarını inceleyerek hedefe yönelik tekrar yapılması önerilir.",
        color: "var(--color-pass)"
      };
    } else {
      return {
        title: "Konu Yeniden Ele Alınmalı 🚨",
        desc: "Konu kazanımlarında önemli eksikler mevcut. Temel tarihi kavramları ve savaş sürecini yapılandırılmış bir şekilde yeniden anlatmanız önerilir.",
        color: "var(--color-wrong)"
      };
    }
  };

  const feedback = getPedagogicalFeedback(successPercent);

  const handlePrint = () => {
    window.print();
  };

  const filteredLetters = lettersList.filter((lStr) => {
    const letter = lStr as Letter;
    const status = statuses[letter];
    if (filterMode === 'all') return true;
    if (filterMode === 'wrong') return status === 'wrong';
    if (filterMode === 'correct') return status === 'correct';
    if (filterMode === 'pass') return status === 'pass';
    return true;
  });

  return (
    <div style={styles.container} className="printable-area">
      <h1 style={styles.title}>Oyun Raporu</h1>

      {/* Stats Cards */}
      <div style={styles.statsGrid}>
        <div style={styles.percentCard}>
          <span style={styles.percentNumber}>{successPercent}%</span>
          <span style={styles.percentLabel}>Başarı Yüzdesi</span>
        </div>
        
        <div style={{ ...styles.feedbackCard, borderLeft: `8px solid ${feedback.color}` }}>
          <h2 style={{ ...styles.feedbackTitle, color: feedback.color }}>{feedback.title}</h2>
          <p style={styles.feedbackDesc}>{feedback.desc}</p>
        </div>
      </div>

      {isTeamMode ? (
        <div style={styles.teamResults}>
          <div style={styles.teamResultBox}>
            <span style={styles.teamResultName}>{teamNames.teamA || 'Takım A'}</span>
            <span style={styles.teamResultScore}>{teamScores.teamA} Puan</span>
          </div>
          <div style={styles.teamResultBox}>
            <span style={styles.teamResultName}>{teamNames.teamB || 'Takım B'}</span>
            <span style={styles.teamResultScore}>{teamScores.teamB} Puan</span>
          </div>
          <div style={styles.winnerAnnounce}>
            {teamScores.teamA === teamScores.teamB ? (
              <h3>Beraberlik! İki takımı da tebrik ederiz! 🎉</h3>
            ) : (
              <h3>
                Kazanan: {teamScores.teamA > teamScores.teamB ? (teamNames.teamA || 'Takım A') : (teamNames.teamB || 'Takım B')}! 🏆
              </h3>
            )}
          </div>
        </div>
      ) : (
        <div style={styles.scoreAnnounce}>
          <h3>Toplam Skor: {score} Puan</h3>
        </div>
      )}

      {/* Detailed Stat Counters */}
      <div style={styles.countersRow}>
        <span style={{ ...styles.counterBadge, backgroundColor: 'var(--color-correct)' }}>Doğru: {counts.correct}</span>
        <span style={{ ...styles.counterBadge, backgroundColor: 'var(--color-wrong)' }}>Yanlış: {counts.wrong}</span>
        <span style={{ ...styles.counterBadge, backgroundColor: 'var(--color-pass)', color: 'var(--color-text-dark)' }}>Pas/Boş: {counts.pass}</span>
      </div>

      {/* Filter and Action Buttons */}
      <div style={styles.actionsBar} className="no-print">
        <div style={styles.filters}>
          <button 
            onClick={() => setFilterMode('all')} 
            style={{ ...styles.filterBtn, fontWeight: filterMode === 'all' ? 'bold' : 'normal', backgroundColor: filterMode === 'all' ? 'var(--color-accent)' : 'rgba(255,255,255,0.1)' }}
          >
            Tüm Sorular
          </button>
          <button 
            onClick={() => setFilterMode('wrong')} 
            style={{ ...styles.filterBtn, fontWeight: filterMode === 'wrong' ? 'bold' : 'normal', backgroundColor: filterMode === 'wrong' ? 'var(--color-wrong)' : 'rgba(255,255,255,0.1)' }}
          >
            Yanlışlar
          </button>
          <button 
            onClick={() => setFilterMode('pass')} 
            style={{ ...styles.filterBtn, fontWeight: filterMode === 'pass' ? 'bold' : 'normal', backgroundColor: filterMode === 'pass' ? 'var(--color-pass)' : 'rgba(255,255,255,0.1)', color: filterMode === 'pass' ? 'var(--color-text-dark)' : 'white' }}
          >
            Pas/Boşlar
          </button>
        </div>

        <div style={styles.actionButtons}>
          <button onClick={handlePrint} style={{ ...styles.actionBtn, backgroundColor: '#4a607a' }}>Sonucu Yazdır / PDF</button>
          <button onClick={onRestart} style={{ ...styles.actionBtn, backgroundColor: 'var(--color-correct)' }}>Yeniden Oyna</button>
        </div>
      </div>

      {/* Questions Table */}
      <div style={styles.tableContainer}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Harf</th>
              <th style={styles.th}>Kategori</th>
              <th style={styles.th}>Soru</th>
              <th style={styles.th}>Doğru Cevap</th>
              <th style={styles.th}>Cevabınız</th>
              <th style={styles.th}>Durum</th>
            </tr>
          </thead>
          <tbody>
            {filteredLetters.map((lStr) => {
              const letter = lStr as Letter;
              const q = questions[letter];
              const status = statuses[letter];
              const ans = answers[letter];

              let statusLabel = 'Pas/Boş';
              let statusColor = 'var(--color-pass)';
              if (status === 'correct') {
                statusLabel = 'Doğru';
                statusColor = 'var(--color-correct)';
              } else if (status === 'wrong') {
                statusLabel = 'Yanlış';
                statusColor = 'var(--color-wrong)';
              }

              return (
                <tr key={letter} style={styles.tr}>
                  <td style={{ ...styles.td, fontWeight: 'bold', textAlign: 'center' }}>{letter}</td>
                  <td style={{ ...styles.td, textTransform: 'capitalize' }}>{q.category}</td>
                  <td style={styles.td}>{q.prompt}</td>
                  <td style={{ ...styles.td, fontWeight: 'bold' }}>{q.answer}</td>
                  <td style={styles.td}>{ans || '-'}</td>
                  <td style={{ ...styles.td, color: statusColor, fontWeight: 'bold' }}>{statusLabel}</td>
                </tr>
              );
            })}
            {filteredLetters.length === 0 && (
              <tr>
                <td colSpan={6} style={{ ...styles.td, textAlign: 'center', padding: 'var(--space-xl)' }}>
                  Bu filtreye uygun soru bulunmuyor.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Print CSS styles inside a style tag */}
      <style>{`
        @media print {
          .no-print {
            display: none !important;
          }
          body {
            background-color: white !important;
            color: black !important;
          }
          .printable-area {
            background-color: white !important;
            color: black !important;
            padding: 0 !important;
          }
          table {
            border: 1px solid #ccc !important;
          }
          th, td {
            border: 1px solid #ccc !important;
            color: black !important;
          }
        }
      `}</style>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    backgroundColor: 'var(--color-card-bg)',
    color: 'var(--color-text-dark)',
    padding: 'var(--space-xl)',
    borderRadius: 'var(--border-radius-lg)',
    boxShadow: 'var(--shadow-lg)',
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-lg)',
    width: '100%',
  },
  title: {
    textAlign: 'center',
    fontSize: 'var(--font-size-title)',
    fontWeight: 'bold',
    color: 'var(--color-bg)',
    borderBottom: '2px solid rgba(16, 42, 67, 0.1)',
    paddingBottom: 'var(--space-sm)',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 3fr',
    gap: 'var(--space-md)',
    alignItems: 'stretch',
  },
  percentCard: {
    backgroundColor: 'var(--color-bg)',
    color: 'var(--color-text-light)',
    borderRadius: 'var(--border-radius)',
    padding: 'var(--space-md)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    minHeight: '120px',
  },
  percentNumber: {
    fontSize: '3rem',
    fontWeight: 'bold',
    color: 'var(--color-accent)',
  },
  percentLabel: {
    fontSize: '0.8rem',
    opacity: 0.8,
  },
  feedbackCard: {
    backgroundColor: '#ffffff',
    borderRadius: 'var(--border-radius)',
    padding: 'var(--space-md) var(--space-lg)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    boxShadow: 'var(--shadow-sm)',
  },
  feedbackTitle: {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    marginBottom: 'var(--space-xs)',
  },
  feedbackDesc: {
    fontSize: '0.95rem',
    lineHeight: '1.5',
    color: 'var(--color-text-muted)',
  },
  teamResults: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 'var(--space-sm)',
    padding: 'var(--space-md)',
    backgroundColor: '#ffffff',
    borderRadius: 'var(--border-radius)',
    boxShadow: 'var(--shadow-sm)',
  },
  teamResultBox: {
    display: 'flex',
    justifyContent: 'space-between',
    width: '100%',
    maxWidth: '400px',
    padding: 'var(--space-sm) var(--space-md)',
    borderBottom: '1px solid rgba(16,42,67,0.1)',
  },
  teamResultName: {
    fontWeight: 'bold',
  },
  teamResultScore: {
    fontWeight: 'bold',
    color: 'var(--color-bg)',
  },
  winnerAnnounce: {
    marginTop: 'var(--space-sm)',
    color: 'var(--color-correct)',
  },
  scoreAnnounce: {
    textAlign: 'center',
    padding: 'var(--space-sm)',
    fontSize: '1.2rem',
    fontWeight: 'bold',
  },
  countersRow: {
    display: 'flex',
    justifyContent: 'center',
    gap: 'var(--space-md)',
    flexWrap: 'wrap',
  },
  counterBadge: {
    color: 'var(--color-text-light)',
    padding: '6px 16px',
    borderRadius: '20px',
    fontWeight: 'bold',
    fontSize: '0.95rem',
  },
  actionsBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 'var(--space-md)',
    borderTop: '1px solid rgba(16, 42, 67, 0.1)',
    paddingTop: 'var(--space-md)',
  },
  filters: {
    display: 'flex',
    gap: 'var(--space-sm)',
  },
  filterBtn: {
    border: 'none',
    padding: '8px 14px',
    borderRadius: '8px',
    cursor: 'pointer',
    color: 'white',
    transition: 'background-color var(--transition-fast)',
  },
  actionButtons: {
    display: 'flex',
    gap: 'var(--space-sm)',
  },
  actionBtn: {
    border: 'none',
    color: 'white',
    padding: '10px 18px',
    borderRadius: 'var(--border-radius)',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '0.95rem',
  },
  tableContainer: {
    overflowX: 'auto',
    width: '100%',
    marginTop: 'var(--space-md)',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '0.95rem',
    textAlign: 'left',
  },
  th: {
    backgroundColor: 'var(--color-bg)',
    color: 'var(--color-text-light)',
    padding: '12px',
    fontWeight: 'bold',
  },
  tr: {
    borderBottom: '1px solid rgba(16, 42, 67, 0.1)',
    backgroundColor: '#ffffff',
  },
  td: {
    padding: '12px',
    verticalAlign: 'top',
    lineHeight: '1.4',
  },
};
