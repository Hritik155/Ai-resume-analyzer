from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import json
import PyPDF2
import docx
import io
import re

app = Flask(__name__)
CORS(app)

# Load trained model and skills
try:
    model = joblib.load('ats_model.pkl')
    with open('skills.json', 'r') as f:
        TECH_SKILLS = json.load(f)
    print("✅ Model and skills loaded successfully")
except:
    model = None
    TECH_SKILLS = []
    print("⚠️ Model not found. Run train_model.py first!")

def extract_text_from_pdf(file_stream):
    """Extract text from PDF file"""
    pdf_reader = PyPDF2.PdfReader(file_stream)
    text = ""
    for page in pdf_reader.pages:
        text += page.extract_text()
    return text

def extract_text_from_docx(file_stream):
    """Extract text from DOCX file"""
    doc = docx.Document(file_stream)
    text = "\n".join([paragraph.text for paragraph in doc.paragraphs])
    return text

def extract_text_from_file(file):
    """Extract text based on file type"""
    filename = file.filename.lower()
    
    if filename.endswith('.pdf'):
        return extract_text_from_pdf(io.BytesIO(file.read()))
    elif filename.endswith('.docx'):
        return extract_text_from_docx(io.BytesIO(file.read()))
    elif filename.endswith('.txt'):
        return file.read().decode('utf-8')
    else:
        raise ValueError("Unsupported file format")

def create_features(text):
    """Extract features from resume text"""
    text_lower = text.lower()
    
    # Count skills
    skill_count = sum(1 for skill in TECH_SKILLS if skill in text_lower)
    
    # Count experience indicators
    experience_keywords = ['years', 'experience', 'developed', 'implemented', 'managed', 'led']
    experience_count = sum(1 for kw in experience_keywords if kw in text_lower)
    
    # Check for quantifiable achievements
    has_numbers = 1 if any(char.isdigit() for char in text) else 0
    
    # Check for certifications
    has_cert = 1 if 'certified' in text_lower or 'certification' in text_lower else 0
    
    # Text length (normalized)
    text_length = len(text) / 1000
    
    return [[skill_count, experience_count, has_numbers, has_cert, text_length]]

def analyze_resume_content(text):
    """Analyze resume and return detailed results"""
    text_lower = text.lower()
    
    # Find matched skills
    matched_skills = [skill for skill in TECH_SKILLS if skill in text_lower]
    
    # Predict ATS score using ML model
    if model:
        features = create_features(text)
        predicted_score = int(model.predict(features)[0])
    else:
        # Fallback scoring
        predicted_score = min(50 + len(matched_skills) * 3, 100)
    
    # Find skill gaps (popular skills not in resume)
    popular_skills = ['react', 'python', 'aws', 'docker', 'typescript', 'node.js', 'kubernetes', 'mongodb']
    skill_gaps = [skill for skill in popular_skills if skill not in matched_skills][:4]
    
    # Generate suggestions
    suggestions = []
    
    if predicted_score < 70:
        suggestions.append("Add more technical skills relevant to your target role")
    
    if not re.search(r'\d+%|\d+\+', text):
        suggestions.append('Include quantifiable achievements (e.g., "Improved performance by 40%")')
    
    if len(matched_skills) < 5:
        suggestions.append("Expand your technical skills section with relevant technologies")
    
    if 'github' not in text_lower and 'portfolio' not in text_lower:
        suggestions.append("Add links to GitHub profile or portfolio projects")
    
    if skill_gaps:
        suggestions.append(f"Consider learning in-demand skills: {', '.join(skill_gaps[:2])}")
    
    if 'certification' not in text_lower:
        suggestions.append("Include relevant certifications to boost ATS score")
    
    return {
        'atsScore': predicted_score,
        'matchedSkills': matched_skills[:12],
        'skillGaps': skill_gaps,
        'suggestions': suggestions[:5]
    }

@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'model_loaded': model is not None
    })

@app.route('/analyze', methods=['POST'])
def analyze():
    """Analyze resume endpoint"""
    try:
        # Check if file is present
        if 'resume' not in request.files:
            return jsonify({'error': 'No file provided'}), 400
        
        file = request.files['resume']
        
        if file.filename == '':
            return jsonify({'error': 'No file selected'}), 400
        
        # Extract text from file
        text = extract_text_from_file(file)
        
        if not text or len(text.strip()) < 50:
            return jsonify({'error': 'Resume appears to be empty or too short'}), 400
        
        # Analyze resume
        analysis = analyze_resume_content(text)
        analysis['fileName'] = file.filename
        
        return jsonify(analysis), 200
        
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        print(f"Error: {str(e)}")
        return jsonify({'error': 'Failed to analyze resume'}), 500

@app.route('/skills', methods=['GET'])
def get_skills():
    """Get list of tracked skills"""
    return jsonify({'skills': TECH_SKILLS})

if __name__ == '__main__':
    print("🚀 Starting Resume Analyzer API...")
    print("📡 Server running on http://localhost:5000")
    app.run(debug=True, port=5000)
