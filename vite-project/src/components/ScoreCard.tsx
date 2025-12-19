interface ScoreCardProps {
  score: number;
  label: string;
}

export const ScoreCard = ({ score, label }: ScoreCardProps) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return '#4caf50';
    if (score >= 60) return '#ff9800';
    return '#f44336';
  };

  return (
    <div className="score-card">
      <div 
        className="score-circle" 
        style={{ borderColor: getScoreColor(score) }}
      >
        <span className="score-value">{score}</span>
        <span className="score-max">/100</span>
      </div>
      <p className="score-label">{label}</p>
    </div>
  );
};
