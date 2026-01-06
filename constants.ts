
import { Certification, Project, Article } from './types';

export const INITIAL_CERTIFICATIONS: Certification[] = [
  {
    id: '1',
    title: 'Advanced Machine Learning Algorithms',
    institution: 'United Latino Students Association',
    date: 'Jan 2025',
    skills: ['ML', 'Algorithms', 'Deep Learning'],
  },
  {
    id: '2',
    title: 'Google APIs Speech & Language Skill Badge',
    institution: 'Google',
    date: 'Jan 2025',
    skills: ['Cloud NLP', 'Speech-to-Text', 'API Integration'],
  },
  {
    id: '3',
    title: 'Business Model Canvas',
    institution: 'Kennesaw State University',
    date: 'Jan 2025',
    skills: ['Strategy', 'Entrepreneurship', 'Business Analysis'],
  },
  {
    id: '4',
    title: 'Vertex AI Generative AI Explorer',
    institution: 'Google',
    date: 'Jan 2025',
    skills: ['GenAI', 'Vertex AI', 'Prompt Engineering'],
  },
  {
    id: '5',
    title: 'Machine Learning Specialization',
    institution: 'Stanford University',
    date: 'Jan 2025',
    skills: ['Supervised Learning', 'Unsupervised Learning'],
  },
  {
    id: '6',
    title: 'CCNA, Python Essentials',
    institution: 'Cisco Networking Academy',
    date: 'Dec 2024',
    skills: ['Networking', 'Python', 'Security'],
  }
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'AI-Powered Legal Document Summarizer',
    description: 'A comprehensive tool designed to streamline the analysis of legal documents by extracting text from scanned images or PDFs, translating multilingual content (FR, ES, DE to EN), detecting key legal clauses, and identifying named entities.',
    technologies: ['Hugging Face (BART, MarianMT)', 'Tesseract OCR', 'SpaCy', 'PDFMiner', 'PyTorch', 'Streamlit'],
    outcomes: [
      'Automated detection of confidentiality, indemnity, and GDPR clauses.',
      'Text extraction from complex PDFs using Tesseract OCR.',
      'Multilingual support via MarianMT conversion to English.',
      'NER for critical entities: names, dates, and locations.'
    ],
    githubLink: '#',
  },
  {
    id: 'p2',
    title: 'Breast Cancer Prediction',
    description: 'Machine learning project designed to predict Malignant or Benign cancer types using the Wisconsin Diagnostic dataset. Features a full EDA pipeline and feature scaling.',
    technologies: ['Scikit-learn', 'Pandas', 'Matplotlib (ROC Curves)', 'Python', 'Feature Scaling'],
    outcomes: [
      'Accurate predictive model with ROC curve evaluation.',
      'Comprehensive EDA and data processing system.',
      'User-friendly interface for inputting feature values.'
    ],
    githubLink: 'https://lnkd.in/dmXu24Wa',
  },
  {
    id: 'p3',
    title: 'SMS Spam Detection System',
    description: 'A fusion of NLP and Machine Learning to combat digital phishing and fraud. Employs sophisticated text purification and vectorization for high precision.',
    technologies: ['NLP', 'TF-IDF Vectorization', 'Multinomial Naive Bayes', 'Stemming', 'Streamlit'],
    outcomes: [
      'Purification pipeline: stemming, stopwords removal, and alphabetic filtering.',
      'Multinomial Naive Bayes implementation for imbalanced data.',
      'Real-time classification via an intuitive Streamlit app.'
    ],
    githubLink: '#',
  },
  {
    id: 'p4',
    title: 'Vrinda Store Data Analysis Dashboard',
    description: 'Annual sales report and interactive dashboard for an Indian store to understand customer demographics and optimize growth strategy.',
    technologies: ['Excel', 'Pivot Tables', 'Interactive Dashboards', 'Slicer Connections'],
    outcomes: [
      'Discovered women account for 65% of total purchases.',
      'Identified MH, KA, and UP as primary sales drivers.',
      'Determined target age group (30-49) contributes 50% of revenue.',
      'Optimized sales channel strategy (Amazon, Flipkart, Myntra).'
    ],
    githubLink: '#',
  }
];

export const INITIAL_ARTICLES: Article[] = [
  {
    id: 'a1',
    title: 'Why I Build: A Lifelong Learner’s Manifesto',
    summary: 'Exploring the intersection of technology, data, and empathy. Why curiosity drives innovation.',
    content: 'I’m someone who’s endlessly curious... To me, knowledge is most powerful when it’s shared.',
    date: 'Feb 2025',
    author: 'Anmol Yaseen',
    tags: ['Mindset', 'AI', 'Learning'],
  },
  {
    id: 'a2',
    title: 'The Intersection of Tech and Creativity',
    summary: 'Thinking deeply about how we create tools that make life easier for others.',
    content: 'I strive to create work that not only reflects skill and innovation but also has a positive impact.',
    date: 'Jan 2025',
    author: 'Anmol Yaseen',
    tags: ['Design', 'UX', 'Purpose'],
  }
];
