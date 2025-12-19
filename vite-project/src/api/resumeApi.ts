import axios, { AxiosError } from 'axios';
import * as pdfjsLib from 'pdfjs-dist';
import type { ResumeAnalysis } from '../types';

// Set up PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

const MAX_RETRIES = 3;
const RETRY_DELAY = 1000;

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Common tech skills database
const TECH_SKILLS = {
  frontend: ['React', 'Vue', 'Angular', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Tailwind', 'Redux', 'Next.js'],
  backend: ['Node.js', 'Python', 'Java', 'C#', 'Go', 'Ruby', 'PHP', 'Django', 'Flask', 'Express'],
  database: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'DynamoDB', 'Firebase'],
  cloud: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'Jenkins', 'GitHub Actions'],
  tools: ['Git', 'Jira', 'Agile', 'REST API', 'GraphQL', 'Microservices', 'Testing', 'Jest']
};

const ALL_SKILLS = Object.values(TECH_SKILLS).flat();

// Extract text from PDF
const extractTextFromPDF = async (file: File): Promise<string> => {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  let fullText = '';

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    const pageText = textContent.items
      .map((item: any) => item.str)
      .join(' ');
    fullText += pageText + '\n';
  }

  return fullText;
};

// Extract text from plain text file
const extractTextFromTextFile = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result;
      if (typeof result === 'string') {
        resolve(result);
      } else {
        reject(new Error('Failed to read file as text'));
      }
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsText(file, 'UTF-8'); // Explicitly set UTF-8 encoding
  });
};

// Parse text content from file based on type
const extractTextFromFile = async (file: File): Promise<string> => {
  const fileType = file.type;
  const fileName = file.name.toLowerCase();

  console.log('File type:', fileType, 'File name:', fileName);

  // Handle PDF files
  if (fileType === 'application/pdf' || fileName.endsWith('.pdf')) {
    return await extractTextFromPDF(file);
  }

  // Handle text files (txt, doc, docx - treating as text)
  return await extractTextFromTextFile(file);
};

// Analyze resume content
const analyzeContent = (content: string, fileName: string): ResumeAnalysis => {
  console.log('📄 Extracted text (first 200 chars):', content.substring(0, 200));
  console.log('📊 Total characters:', content.length);
  
  const contentLower = content.toLowerCase();
  // Find matched skills
  const matchedSkills = ALL_SKILLS.filter(skill => 
    contentLower.includes(skill.toLowerCase())
  );
  
  // Calculate ATS score based on various factors
  let score = 50;
  
  // Skill presence (max 30 points)
  score += Math.min(matchedSkills.length * 3, 30);
  
  // Keywords presence (max 20 points)
  const keywords = ['experience', 'developed', 'implemented', 'managed', 'led', 'created'];
  const keywordCount = keywords.filter(kw => contentLower.includes(kw)).length;
  score += Math.min(keywordCount * 3, 20);
  
  // Quantifiable achievements (numbers/percentages)
  const hasNumbers = /\d+%|\d+\+/.test(content);
  if (hasNumbers) score += 10;
  
  // Contact info
  const hasEmail = /@/.test(content);
  const hasPhone = /\d{3}[-.]?\d{3}[-.]?\d{4}/.test(content);
  if (hasEmail) score += 5;
  if (hasPhone) score += 5;
  
  // Cap at 100
  score = Math.min(score, 100);
  
  // Suggest skill gaps (popular skills not in resume)
  const popularSkills = ['React', 'Python', 'AWS', 'Docker', 'TypeScript', 'Node.js', 'Kubernetes', 'MongoDB'];
  const skillGaps = popularSkills
    .filter(skill => !matchedSkills.includes(skill))
    .slice(0, 4);
  
  // Generate suggestions
  const suggestions: string[] = [];
  
  if (score < 70) {
    suggestions.push('Add more technical skills relevant to your target role');
  }
  if (!hasNumbers) {
    suggestions.push('Include quantifiable achievements (e.g., "Improved performance by 40%")');
  }
  if (matchedSkills.length < 5) {
    suggestions.push('Expand your technical skills section with relevant technologies');
  }
  if (!contentLower.includes('github') && !contentLower.includes('portfolio')) {
    suggestions.push('Add links to GitHub profile or portfolio projects');
  }
  if (skillGaps.length > 0) {
    suggestions.push(`Consider learning in-demand skills: ${skillGaps.slice(0, 2).join(', ')}`);
  }
  if (!contentLower.includes('certification')) {
    suggestions.push('Include relevant certifications to boost ATS score');
  }
  
  return {
    atsScore: score,
    matchedSkills: matchedSkills.slice(0, 12),
    skillGaps,
    suggestions: suggestions.slice(0, 5),
    fileName
  };
};

// Enhanced mock API with actual content parsing
export const mockAnalyzeResume = async (file: File): Promise<ResumeAnalysis> => {
  await delay(1500);
  
  try {
    console.log('🔍 Starting file analysis for:', file.name);
    console.log('📦 File size:', file.size, 'bytes');
    console.log('📝 File type:', file.type);
    
    // Try to read file content
    const content = await extractTextFromFile(file);
    
    if (!content || content.trim().length === 0) {
      throw new Error('File appears to be empty');
    }
    
    return analyzeContent(content, file.name);
  } catch (error) {
    // Fallback to basic analysis if file can't be read
    console.error('❌ Error parsing file:', error);
    console.warn('⚠️ Using fallback analysis');
    return {
      atsScore: 75,
      matchedSkills: ['JavaScript', 'React', 'Node.js', 'Git', 'REST API'],
      skillGaps: ['AWS', 'Docker', 'TypeScript', 'Kubernetes'],
      suggestions: [
        'Add more quantifiable achievements with metrics',
        'Include relevant certifications',
        'Expand technical skills section',
        'Add links to GitHub or portfolio'
      ],
      fileName: file.name
    };
  }
};

// Real API integration with retry logic (for future use)
export const analyzeResume = async (file: File, apiUrl: string): Promise<ResumeAnalysis> => {
  let retryCount = 0;

  while (retryCount < MAX_RETRIES) {
    try {
      const formData = new FormData();
      formData.append('resume', file);

      const response = await axios.post<ResumeAnalysis>(`${apiUrl}/analyze`, formData, {
        timeout: 10000,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      return response.data;
    } catch (error) {
      retryCount++;

      if (retryCount >= MAX_RETRIES) {
        throw new Error(`Failed after ${MAX_RETRIES} attempts`);
      }

      const axiosError = error as AxiosError;
      if (axiosError.response?.status === 429 || axiosError.code === 'ECONNABORTED') {
        await delay(RETRY_DELAY * retryCount);
      } else {
        throw error;
      }
    }
  }

  throw new Error('Analysis failed');
};

// Configuration: Set to true to use real backend API
const USE_REAL_API = true;
const BACKEND_URL = 'http://localhost:5000';

// Main analyze function that switches between mock and real API
export const analyzeResumeFile = async (file: File): Promise<ResumeAnalysis> => {
  if (USE_REAL_API) {
    console.log('🌐 Using real backend API');
    return await analyzeResume(file, BACKEND_URL);
  } else {
    console.log('🎭 Using mock API with content parsing');
    return await mockAnalyzeResume(file);
  }
};
