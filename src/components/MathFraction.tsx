import React from 'react';

interface FractionProps {
  num: React.ReactNode;
  den: React.ReactNode;
  className?: string;
}

export const Fraction: React.FC<FractionProps> = ({ num, den, className = '' }) => {
  return (
    <span
      className={`inline-flex flex-col items-center justify-center align-middle mx-1 px-0.5 leading-none font-mono tabular-nums ${className}`}
    >
      <span className="border-b-[1.5px] border-current px-1 pb-[2px] text-[0.86em]">
        {num}
      </span>
      <span className="px-1 pt-[2px] text-[0.86em]">{den}</span>
    </span>
  );
};

interface MathTextProps {
  text: string;
  className?: string;
}

/**
 * Parses inline [[numerator|denominator]] tokens into crisp horizontal-bar fractions.
 */
export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const parts = text.split(/(\[\[[^\[\]]+\|[^\[\]]+\]\])/g);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        const match = part.match(/^\[\[(.+?)\|(.+?)\]\]$/);
        if (match) {
          return <Fraction key={idx} num={match[1]} den={match[2]} />;
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
};
