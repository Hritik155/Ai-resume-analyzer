import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
import joblib
import json

# Sample training data for ATS scoring
TRAINING_DATA = [
    {"text": "React JavaScript TypeScript Node.js MongoDB AWS Docker developed implemented 5+ years experience", "score": 95},
    {"text": "Python Django PostgreSQL REST API CI/CD Jenkins managed team led projects", "score": 90},
    {"text": "Java Spring Boot MySQL microservices Kubernetes deployed scalable applications", "score": 88},
    {"text": "HTML CSS JavaScript jQuery basic web development", "score": 65},
    {"text": "React Vue Angular TypeScript Redux Next.js frontend developer expert", "score": 92},
    {"text": "AWS Lambda S3 DynamoDB serverless architecture cloud engineer certified", "score": 94},
    {"text": "Python machine learning TensorFlow PyTorch data science AI models", "score": 91},
    {"text": "Node.js Express MongoDB REST API backend developer microservices", "score": 87},
    {"text": "DevOps Docker Kubernetes CI/CD GitHub Actions automation infrastructure", "score": 89},
    {"text": "Full stack developer React Node.js PostgreSQL AWS deployed production", "score": 93},
    {"text": "Junior developer learning programming basic HTML CSS", "score": 55},
    {"text": "Senior engineer 10+ years Java Spring microservices led team architecture", "score": 96},
    {"text": "Data analyst Python pandas SQL visualization Tableau Power BI", "score": 82},
    {"text": "Mobile developer React Native iOS Android published apps", "score": 85},
    {"text": "QA engineer testing automation Selenium Jest unit tests", "score": 78},
]

# Common tech skills for feature extraction
TECH_SKILLS = [
    'react', 'vue', 'angular', 'javascript', 'typescript', 'html', 'css',
    'node.js', 'python', 'java', 'c#', 'go', 'ruby', 'php',
    'mongodb', 'postgresql', 'mysql', 'redis', 'dynamodb',
    'aws', 'azure', 'gcp', 'docker', 'kubernetes',
    'git', 'jira', 'agile', 'rest api', 'graphql', 'microservices'
]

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
    
    return [skill_count, experience_count, has_numbers, has_cert, text_length]

def train_model():
    """Train the ATS scoring model"""
    print("🚀 Starting model training...")
    
    # Prepare training data
    X = []
    y = []
    
    for item in TRAINING_DATA:
        features = create_features(item['text'])
        X.append(features)
        y.append(item['score'])
    
    X = np.array(X)
    y = np.array(y)
    
    print(f"📊 Training samples: {len(X)}")
    print(f"📈 Feature dimensions: {X.shape[1]}")
    
    # Split data
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    # Train Random Forest model
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)
    
    # Evaluate
    train_score = model.score(X_train, y_train)
    test_score = model.score(X_test, y_test)
    
    print(f"✅ Training accuracy: {train_score:.2%}")
    print(f"✅ Testing accuracy: {test_score:.2%}")
    
    # Save model
    joblib.dump(model, 'ats_model.pkl')
    print("💾 Model saved as 'ats_model.pkl'")
    
    # Save skill list
    with open('skills.json', 'w') as f:
        json.dump(TECH_SKILLS, f)
    print("💾 Skills saved as 'skills.json'")
    
    return model

if __name__ == "__main__":
    train_model()
    print("\n🎉 Training complete!")
