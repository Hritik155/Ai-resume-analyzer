# 🚀 Quick Start Guide

## ✅ Current Status

Both servers are **RUNNING**:

- **Backend (Flask + ML)**: http://localhost:5000 ✅
- **Frontend (React)**: http://localhost:5174 ✅

## 🎯 How to Use

1. **Open the app**: Go to http://localhost:5174 in your browser

2. **Upload a resume**: 
   - Click "Choose Resume File"
   - Select `vite-project/sample-resume.txt` (or any PDF/TXT/DOCX)
   - Wait for analysis

3. **View results**:
   - ATS Score (ML-powered prediction)
   - Matched Skills (detected from resume)
   - Skill Gaps (popular skills you're missing)
   - Improvement Suggestions

## 🔧 What's Running

### Backend (Port 5000)
- ✅ Flask API server
- ✅ Random Forest ML model loaded
- ✅ PDF/DOCX/TXT parser ready
- ✅ CORS enabled for frontend

### Frontend (Port 5174)
- ✅ React + TypeScript app
- ✅ Connected to real backend API
- ✅ PDF.js for client-side parsing
- ✅ Responsive UI with error handling

## 🧪 Test the API Directly

```bash
# Health check
curl http://localhost:5000/health

# Get tracked skills
curl http://localhost:5000/skills

# Analyze resume (use Postman or frontend)
POST http://localhost:5000/analyze
Body: form-data with 'resume' file
```

## 📊 How It Works

1. **Upload**: User uploads resume file
2. **Extract**: Backend extracts text (PyPDF2/python-docx)
3. **Analyze**: ML model analyzes features:
   - Skill count (40+ tech skills)
   - Experience keywords
   - Quantifiable achievements
   - Certifications
   - Resume length
4. **Predict**: Random Forest predicts ATS score
5. **Display**: Frontend shows results with visualizations

## 🛑 To Stop Servers

Backend: Press `CTRL+C` in backend terminal
Frontend: Press `CTRL+C` in frontend terminal

Or use Kiro's process manager to stop them.

## 🔄 To Restart

If you need to restart:

```bash
# Backend
cd backend
python app.py

# Frontend
cd vite-project
npm run dev
```

## 📝 Configuration

The frontend is currently set to use the **real backend API**.

To switch back to mock API:
- Edit `vite-project/src/api/resumeApi.ts`
- Change `USE_REAL_API = false`

## 🎉 You're All Set!

Open http://localhost:5174 and start analyzing resumes!
