import React from 'react';
import { Letter, QuestionStatus } from '../domain/types';
import { lettersList } from '../data/questions';

type LetterRingProps = {
  statuses: Record<Letter, QuestionStatus>;
  currentLetter: Letter | null;
  onLetterClick?: (letter: Letter) => void;
};

export const LetterRing: React.FC<LetterRingProps> = ({
  statuses,
  currentLetter,
  onLetterClick,
}) => {
  const totalLetters = lettersList.length;
  const radius = 38; // Radius of the ring
  const centerX = 50; // Center X of SVG
  const centerY = 50; // Center Y of SVG

  // Get status color for each letter
  const getColors = (status: QuestionStatus, isActive: boolean) => {
    if (isActive) {
      return {
        bg: 'var(--color-accent)',
        text: 'var(--color-text-dark)',
        stroke: 'var(--color-text-light)',
      };
    }
    switch (status) {
      case 'correct':
        return { bg: 'var(--color-correct)', text: 'var(--color-text-light)', stroke: 'none' };
      case 'wrong':
        return { bg: 'var(--color-wrong)', text: 'var(--color-text-light)', stroke: 'none' };
      case 'pass':
        return { bg: 'var(--color-pass)', text: 'var(--color-text-light)', stroke: 'none' };
      case 'active':
        return { bg: 'var(--color-accent)', text: 'var(--color-text-dark)', stroke: 'var(--color-text-light)' };
      case 'pending':
      default:
        return { bg: 'var(--color-pending)', text: 'var(--color-text-dark)', stroke: 'none' };
    }
  };

  return (
    <div style={styles.container}>
      <svg
        viewBox="0 0 100 100"
        style={styles.svg}
        aria-label="Passaparola Harf Çemberi"
      >
        {/* Background circle connecting all letters */}
        <circle
          cx={centerX}
          cy={centerY}
          r={radius}
          fill="none"
          stroke="rgba(219, 226, 236, 0.15)"
          strokeWidth="1.5"
        />

        {/* Letters */}
        {lettersList.map((letterStr, index) => {
          const letter = letterStr as Letter;
          const status = statuses[letter];
          const isActive = currentLetter === letter;

          // Calculate position
          const angle = (index / totalLetters) * 2 * Math.PI - Math.PI / 2;
          const x = centerX + radius * Math.cos(angle);
          const y = centerY + radius * Math.sin(angle);

          const { bg, text, stroke } = getColors(status, isActive);

          return (
            <g
              key={letter}
              transform={`translate(${x}, ${y})`}
              style={{ cursor: onLetterClick ? 'pointer' : 'default' }}
              onClick={() => onLetterClick?.(letter)}
              tabIndex={0}
              aria-label={`Harf ${letter}: ${status}`}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && onLetterClick) {
                  onLetterClick(letter);
                }
              }}
            >
              <circle
                r="4.2"
                fill={bg}
                stroke={stroke}
                strokeWidth={isActive ? '0.6' : '0'}
                className={isActive ? 'pulse-animation' : ''}
                style={{
                  transition: 'fill var(--transition-fast), stroke var(--transition-fast)',
                }}
              />
              <text
                textAnchor="middle"
                dominantBaseline="central"
                fill={text}
                fontSize="4.2"
                fontWeight="bold"
                style={{
                  pointerEvents: 'none',
                  userSelect: 'none',
                  fontFamily: 'var(--font-family)',
                }}
              >
                {letter}
              </text>
            </g>
          );
        })}

        {/* Center active letter display */}
        {currentLetter && (
          <g transform={`translate(${centerX}, ${centerY})`}>
            <circle
              r="10"
              fill="rgba(247, 243, 232, 0.05)"
              stroke="var(--color-accent)"
              strokeWidth="0.5"
            />
            <text
              textAnchor="middle"
              dominantBaseline="central"
              fill="var(--color-accent)"
              fontSize="12"
              fontWeight="bold"
              style={{
                fontFamily: 'var(--font-family)',
              }}
            >
              {currentLetter}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    width: '100%',
    maxWidth: '500px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 'var(--space-md)',
  },
  svg: {
    width: '100%',
    height: 'auto',
    overflow: 'visible',
  },
};
