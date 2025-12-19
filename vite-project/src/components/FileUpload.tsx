import { ChangeEvent } from 'react';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  disabled?: boolean;
}

export const FileUpload = ({ onFileSelect, disabled = false }: FileUploadProps) => {
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  };

  return (
    <div className="file-upload">
      <input
        type="file"
        accept=".pdf,.doc,.docx,.txt"
        onChange={handleFileChange}
        disabled={disabled}
        id="resume-upload"
      />
      <label htmlFor="resume-upload" className={disabled ? 'disabled' : ''}>
        Choose Resume File (PDF, TXT, DOC)
      </label>
    </div>
  );
};
