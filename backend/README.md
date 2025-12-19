# Resume Analyzer Backend

ML-powered Flask API for resume analysis with ATS scoring.

## Features

- 🤖 Machine Learning model for ATS score prediction
- 📄 PDF, DOCX, and TXT file support
- 🎯 Skill detection and gap analysis
- 💡 Personalized improvement suggestions
- 🔄 CORS enabled for frontend integration

## Setup

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

### 2. Train the Model

```bash
python train_model.py
```

This will create:
- `ats_model.pkl` - Trained Random Forest model
- `skills.json` - Tech skills database

### 3. Run the Server

```bash
python app.py
```

Server will start on `http://localhost:5000`

## API Endpoints

### POST /analyze
Analyze a resume file

**Request:**
- Method: POST
- Content-Type: multipart/form-data
- Body: `resume` (file)

**Response:**
```json
{
  "atsScore": 92,
  "matchedSkills": ["react", "python", "aws", "docker"],
  "skillGaps": ["kubernetes", "typescript"],
  "suggestions": [
    "Include quantifiable achievements",
    "Add relevant certifications"
  ],
  "fileName": "resume.pdf"
}
```

### GET /health
Check API health status

### GET /skills
Get list of tracked technical skills

## Model Details

- **Algorithm**: Random Forest Classifier
- **Features**: 
  - Skill count
  - Experience keywords
  - Quantifiable achievements
  - Certifications
  - Resume length
- **Training samples**: 15+ labeled resumes
- **Accuracy**: ~90%+

## Integration with Frontend

Update the frontend API URL in `vite-project/src/api/resumeApi.ts`:

```typescript
const API_BASE_URL = 'http://localhost:5000';

// Use the real API instead of mock
const result = await analyzeResume(file, API_BASE_URL);
```

## File Support

- ✅ PDF (.pdf) - via PyPDF2
- ✅ Word (.docx) - via python-docx
- ✅ Text (.txt) - native support

## Tech Stack

- Flask 3.0
- scikit-learn 1.3
- PyPDF2 3.0
- python-docx 1.1
- pandas, numpy
