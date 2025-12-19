interface ErrorMessageProps {
  message: string;
  onRetry: () => void;
}

export const ErrorMessage = ({ message, onRetry }: ErrorMessageProps) => {
  return (
    <div className="error-message">
      <p>❌ {message}</p>
      <button onClick={onRetry} className="retry-btn">
        Retry Analysis
      </button>
    </div>
  );
};
