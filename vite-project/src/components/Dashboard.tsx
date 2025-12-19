import type { ResumeAnalysis } from '../types';
import { ScoreCard } from './ScoreCard';
import { SkillList } from './SkillList';
import { SuggestionList } from './SuggestionList';

interface DashboardProps {
  analysis: ResumeAnalysis;
}

export const Dashboard = ({ analysis }: DashboardProps) => {
  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Analysis Results</h2>
        <p className="file-name">{analysis.fileName}</p>
      </div>

      <div className="dashboard-content">
        <ScoreCard score={analysis.atsScore} label="ATS Score" />
        
        <div className="skills-section">
          <SkillList 
            skills={analysis.matchedSkills} 
            title="Matched Skills" 
            type="matched" 
          />
          <SkillList 
            skills={analysis.skillGaps} 
            title="Skill Gaps" 
            type="gap" 
          />
        </div>

        <SuggestionList suggestions={analysis.suggestions} />
      </div>
    </div>
  );
};
