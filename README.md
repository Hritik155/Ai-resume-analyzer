<<<<<<< HEAD
# 🎯 AI Resume Analyzer - Full Stack

Complete ML-powered resume analysis system with React frontend and Flask backend.

## Project Structure

```
├── vite-project/          # React Frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── api/          # API integration layer
│   │   └── types.ts      # TypeScript definitions
│   └── sample-resume.txt # Test resume file
│
└── backend/              # Python Flask Backend
    ├── app.py           # Flask API server
    ├── train_model.py   # ML model training
    └── requirements.txt # Python dependencies
```

## Quick Start

### Option 1: Frontend Only (Mock API)

```bash
cd vite-project
npm install
npm run dev
```

Upload `sample-resume.txt` to test. The app uses intelligent content parsing.

### Option 2: Full Stack (Real ML Backend)

**Backend Setup:**
```bash
cd backend
pip install -r requirements.txt
python train_model.py
python app.py
```

**Frontend Setup:**
```bash
cd vite-project

# Edit src/api/resumeApi.ts and set:
# const USE_REAL_API = true;

npm run dev
```

## Features

### Frontend (React + TypeScript)
- ✅ File upload (PDF, TXT, DOCX)
- ✅ Real-time ATS scoring
- ✅ Skill detection & gap analysis
- ✅ Responsive dashboard UI
- ✅ Error handling with retry logic
- ✅ 8+ reusable components
- ✅ PDF text extraction

### Backend (Flask + ML)
- ✅ Random Forest ML model
- ✅ PDF/DOCX/TXT parsing
- ✅ REST API with CORS
- ✅ Skill database (40+ skills)
- ✅ Retry logic & error handling
- ✅ Health check endpoint

## Tech Stack

**Frontend:**
- React 19
- TypeScript
- Vite
- Axios
- PDF.js

**Backend:**
- Flask 3.0
- scikit-learn
- PyPDF2
- python-docx
- pandas, numpy

## API Endpoints

### POST /analyze
Analyze resume file
- **Input**: multipart/form-data with `resume` file
- **Output**: JSON with ATS score, skills, gaps, suggestions

### GET /health
Check API status

### GET /skills
Get tracked skills list

## How It Works

1. **File Upload**: User uploads resume (PDF/TXT/DOCX)
2. **Text Extraction**: Backend extracts text using PyPDF2/python-docx
3. **Feature Engineering**: Extracts skills, keywords, achievements
4. **ML Prediction**: Random Forest model predicts ATS score
5. **Analysis**: Identifies matched skills and gaps
6. **Suggestions**: Generates personalized improvement tips

## Configuration

Toggle between mock and real API in `vite-project/src/api/resumeApi.ts`:

```typescript
const USE_REAL_API = false;  // Set to true for real backend
const BACKEND_URL = 'http://localhost:5000';
```

## Development

**Frontend:**
- Dev server: `npm run dev` (port 5173)
- Build: `npm run build`
- Lint: `npm run lint`

**Backend:**
- Dev server: `python app.py` (port 5000)
- Train model: `python train_model.py`
- Test: Upload files via Postman or frontend

## Testing

1. Start backend: `python backend/app.py`
2. Start frontend: `npm run dev` in vite-project
3. Upload `sample-resume.txt`
4. View analysis results

## Future Enhancements

- [ ] User authentication
- [ ] Resume history/storage
- [ ] More ML models (NLP, deep learning)
- [ ] Job description matching
- [ ] Resume templates
- [ ] Export reports as PDF

## License

MIT
=======
# Ai-resume-analyzer
AI-powered resume analyzer frontend that extracts text from PDF, calculates ATS score, finds matched skills &amp; skill gaps, and integrates with a backend API using TypeScript, axios, and pdf.js.
>>>>>>> 5f8a83024d580169c9385463eec985714fa9f1ce
