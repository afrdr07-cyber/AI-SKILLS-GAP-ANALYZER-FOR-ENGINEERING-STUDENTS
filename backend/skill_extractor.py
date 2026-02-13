import re
import json
from nltk.tokenize import word_tokenize
from nltk.corpus import stopwords
import nltk

# Download required NLTK data
try:
    nltk.data.find('tokenizers/punkt')
except LookupError:
    nltk.download('punkt')

try:
    nltk.data.find('corpora/stopwords')
except LookupError:
    nltk.download('stopwords')

# Optional: Try to load spaCy model, but app works without it
try:
    import spacy
    nlp = spacy.load("en_core_web_sm")
except Exception as e:
    print(f"Note: spaCy not available ({type(e).__name__}). Using NLTK-only extraction.")
    nlp = None


def extract_text_from_pdf(file_path: str) -> str:
    """Extract text from PDF file."""
    try:
        from PyPDF2 import PdfReader
        
        text = ""
        with open(file_path, 'rb') as file:
            pdf_reader = PdfReader(file)
            for page in pdf_reader.pages:
                text += page.extract_text()
        return text
    except Exception as e:
        print(f"Error extracting PDF: {e}")
        return ""


def extract_text_from_docx(file_path: str) -> str:
    """Extract text from DOCX file."""
    try:
        from docx import Document
        
        doc = Document(file_path)
        text = ""
        for para in doc.paragraphs:
            text += para.text + "\n"
        return text
    except Exception as e:
        print(f"Error extracting DOCX: {e}")
        return ""


def extract_resume_text(file_path: str, file_type: str) -> str:
    """Extract text from resume based on file type."""
    if file_type.lower() == "pdf":
        return extract_text_from_pdf(file_path)
    elif file_type.lower() in ["docx", "doc"]:
        return extract_text_from_docx(file_path)
    elif file_type.lower() == "txt":
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                return f.read()
        except Exception as e:
            print(f"Error reading TXT file: {e}")
            return ""
    return ""


def clean_text(text: str) -> str:
    """Clean and normalize text."""
    # Convert to lowercase
    text = text.lower()
    
    # Remove URLs
    text = re.sub(r'http\S+|www.\S+', '', text)
    
    # Remove email addresses
    text = re.sub(r'\S+@\S+', '', text)
    
    # Remove special characters but keep spaces
    text = re.sub(r'[^a-zA-Z0-9\s\+\#]', ' ', text)
    
    # Remove extra whitespace
    text = re.sub(r'\s+', ' ', text).strip()
    
    return text


def extract_skills_from_text(text: str, skills_dictionary: dict) -> list:
    """
    Extract relevant skills from resume text using keyword matching.
    """
    # Create a comprehensive skill list from all branches
    all_skills = []
    for branch_skills in skills_dictionary.values():
        all_skills.extend(branch_skills)
    
    # Convert to set for faster lookup
    all_skills_set = set(skill.lower() for skill in all_skills)
    
    # Clean text
    cleaned_text = clean_text(text)
    
    # Tokenize
    tokens = cleaned_text.split()
    
    # Extract skills with context handling
    extracted_skills = []
    text_lower = cleaned_text.lower()
    
    for skill in all_skills:
        skill_lower = skill.lower()
        
        # Check for exact match or close matches
        if skill_lower in text_lower:
            # Verify with word boundary to avoid partial matches
            pattern = r'\b' + re.escape(skill_lower) + r'\b'
            if re.search(pattern, text_lower):
                extracted_skills.append(skill)
        
        # Handle special cases (e.g., "C++" might appear as "C plus plus")
        elif skill.lower() == "c++" and ("c++" in text_lower or "c plus plus" in text_lower):
            extracted_skills.append(skill)
    
    # Remove duplicates while preserving skill names with proper casing
    unique_skills = list(set(extracted_skills))
    
    return sorted(unique_skills)


def load_skills_dictionary(json_path: str = "required_skills.json") -> dict:
    """Load required skills for all branches."""
    try:
        with open(json_path, 'r') as f:
            return json.load(f)
    except Exception as e:
        print(f"Error loading skills dictionary: {e}")
        return {}


def extract_and_analyze_resume(file_path: str, file_type: str, branch: str = None) -> dict:
    """
    Full resume analysis pipeline.
    Returns extracted skills and analysis.
    """
    # Load skills dictionary
    skills_dict = load_skills_dictionary()
    
    # Extract text from resume
    resume_text = extract_resume_text(file_path, file_type)
    
    if not resume_text:
        return {
            "success": False,
            "error": "Could not extract text from resume",
            "extracted_skills": [],
            "matched_skills": [],
            "missing_skills": []
        }
    
    # Extract skills
    extracted_skills = extract_skills_from_text(resume_text, skills_dict)
    
    # If branch is specified, get required skills for that branch
    if branch and branch in skills_dict:
        required_skills = skills_dict[branch]
    else:
        # Get all skills as requirement
        required_skills = []
        for branch_skills in skills_dict.values():
            required_skills.extend(branch_skills)
        required_skills = list(set(required_skills))
    
    # Compare extracted vs required
    matched_skills = [skill for skill in extracted_skills if skill in required_skills]
    missing_skills = [skill for skill in required_skills if skill not in extracted_skills]
    
    # Calculate match percentage
    match_percentage = (len(matched_skills) / len(required_skills) * 100) if required_skills else 0
    
    return {
        "success": True,
        "extracted_skills": extracted_skills,
        "matched_skills": matched_skills,
        "missing_skills": missing_skills,
        "match_percentage": round(match_percentage, 2),
        "total_required": len(required_skills),
        "total_extracted": len(extracted_skills),
        "total_matched": len(matched_skills)
    }
