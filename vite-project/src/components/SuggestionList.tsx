interface SuggestionListProps {
  suggestions: string[];
}

export const SuggestionList = ({ suggestions }: SuggestionListProps) => {
  return (
    <div className="suggestions">
      <h3>Improvement Suggestions</h3>
      <ul>
        {suggestions.map((suggestion, index) => (
          <li key={index}>{suggestion}</li>
        ))}
      </ul>
    </div>
  );
};
