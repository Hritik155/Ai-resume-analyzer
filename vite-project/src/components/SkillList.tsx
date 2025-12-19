interface SkillListProps {
  skills: string[];
  title: string;
  type: 'matched' | 'gap';
}

export const SkillList = ({ skills, title, type }: SkillListProps) => {
  return (
    <div className={`skill-list ${type}`}>
      <h3>{title}</h3>
      <div className="skills">
        {skills.map((skill, index) => (
          <span key={index} className="skill-tag">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};
