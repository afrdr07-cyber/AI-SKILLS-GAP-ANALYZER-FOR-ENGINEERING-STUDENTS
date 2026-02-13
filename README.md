# 🧠 SkillGap AI - Engineering Skill Analyzer

A full-stack AI-powered resume analyzer that bridges the skill gap between engineering students and industry requirements.

## 🚀 Features

✅ **Resume Upload** - Support for PDF, DOCX, DOC, and TXT formats  
✅ **AI Skill Extraction** - NLP-based skill extraction using spaCy  
✅ **Skill Gap Analysis** - Detailed comparison with industry-required skills  
✅ **Match Scoring** - Automatic calculation of skill match & gap percentages  
✅ **Leaderboard** - Compare performance with other students  
✅ **Branch-wise Analysis** - CSE, ECE, Mechanical, Civil, IT  
✅ **Interactive Dashboard** - Real-time analytics and visualizations  
✅ **Auto-Excel Storage** - Single Excel file for all student data

---

## 🏗️ Project Structure

```
skillgap-ai/
├── backend/
│   ├── app.py                 # FastAPI application
│   ├── skill_extractor.py     # NLP skill extraction logic
│   ├── skill_comparator.py    # Comparison & scoring logic
│   ├── excel_storage.py       # Excel CRUD operations
│   ├── required_skills.json   # Required skills by branch
│   ├── requirements.txt       # Python dependencies
│   └── students_data.xlsx     # Auto-created student database
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ResumeUploadZone.jsx
│   │   │   ├── SkillScoreCard.jsx
│   │   │   ├── SkillGraph.jsx
│   │   │   ├── ComparisonTable.jsx
│   │   │   └── Leaderboard.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Analyze.jsx
│   │   │   ├── Compare.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   └── .env (environment variables)
│
└── README.md
```

---

## 🔧 Setup & Installation

### 1️⃣ Clone or Download the Project

```bash
cd skillgap-ai
```

### 2️⃣ Backend Setup

Install Python dependencies:

```bash
cd backend
pip install -r requirements.txt
```

Download spaCy model:

```bash
python -m spacy download en_core_web_sm
```

### 3️⃣ Frontend Setup

Install Node.js dependencies:

```bash
cd frontend
npm install
```

---

## ⚡ Running the Application

### Backend (FastAPI + Uvicorn)

```bash
cd backend
uvicorn app:app --reload
```

Server runs on: `http://localhost:8000`
API Docs: `http://localhost:8000/docs`

### Frontend (React)

```bash
cd frontend
npm start
```

App runs on: `http://localhost:3000`

---

## 📱 App Pages

### 1. **Home Page** (`/`)

- Hero section with call-to-actions
- Feature overview (How it works)
- Navigation to Analyze and Compare

### 2. **Analyze Page** (`/analyze`)

- Resume upload zone (drag & drop)
- Student information form
- Branch selection
- Real-time skill analysis
- Detailed results with visualizations

### 3. **Compare Page** (`/compare`)

- View all students in a table
- Filter by branch
- See rankings, scores, and levels
- Quick performance overview

### 4. **Dashboard Page** (`/dashboard`)

- Summary statistics (total students, avg scores, etc.)
- Branch-wise performance charts
- Level distribution
- Top 10 leaderboard
- Detailed insights

---

## 🤖 AI Skill Extraction Logic

The backend uses:

- **spaCy** for NLP tokenization and processing
- **Keyword matching** against required_skills.json
- **Score calculation**:
  - Match % = (Matched Skills / Required Skills) × 100
  - Gap % = 100 - Match %
  - Level: Beginner (0-40%), Intermediate (41-70%), Industry Ready (71-100%)

---

## 📊 Supported Branches

- **CSE** - Computer Science & Engineering
- **ECE** - Electronics & Communication
- **Mechanical** - Mechanical Engineering
- **Civil** - Civil Engineering
- **IT** - Information Technology

Each branch has pre-defined required skills in `required_skills.json`.

---

## 🗄️ Data Storage (Excel)

**File**: `backend/students_data.xlsx`  
**Sheet**: `Students`

### Columns:

- Student_ID (UUID)
- Name
- Email (unique)
- College
- Branch
- Extracted_Skills (comma-separated)
- Matched_Skills (comma-separated)
- Missing_Skills (comma-separated)
- Match_Percentage
- Gap_Percentage
- Level
- Timestamp

**Rules**:

- Auto-created if missing
- Append-only (no overwrites)
- Prevents duplicate emails
- Indexed by Student_ID

---

## 🔌 API Endpoints

### Core Endpoints

#### POST `/upload_resume`

Upload and analyze a resume.

**Request**:

```bash
curl -X POST "http://localhost:8000/upload_resume" \
  -F "file=@resume.pdf" \
  -F "name=John Doe" \
  -F "email=john@example.com" \
  -F "college=XYZ University" \
  -F "branch=CSE"
```

**Response**:

```json
{
  "success": true,
  "student_id": "abc-123-def",
  "analysis": {
    "match_percentage": 65.5,
    "gap_percentage": 34.5,
    "level": "Intermediate"
  },
  "matched_skills": ["Python", "SQL", "Git"],
  "missing_skills": ["Machine Learning", "Docker"],
  "improvement_suggestions": ["Learn Machine Learning", ...]
}
```

#### GET `/student/{student_id}`

Get a specific student's details.

#### GET `/all_students`

Get all students.

#### GET `/leaderboard?limit=10`

Get top N students.

#### GET `/students/branch/{branch}`

Filter students by branch.

#### GET `/compare`

Get comparison analysis across all students.

#### GET `/analytics`

Get overall statistics and analytics.

#### GET `/branches`

Get available branches.

---

## 🎨 Frontend Tech Stack

- **React** - UI framework
- **Material-UI (MUI)** - Component library
- **Recharts** - Data visualization
- **Framer Motion** - Animations
- **Axios** - HTTP client
- **React Router** - Navigation
- **React Dropzone** - File uploads

---

## 🐍 Backend Tech Stack

- **FastAPI** - Web framework
- **Uvicorn** - ASGI server
- **Pandas** - Data processing
- **openpyxl** - Excel writing
- **spaCy** - NLP library
- **scikit-learn** - ML utilities
- **python-docx** - DOCX parsing
- **PyPDF2** - PDF parsing

---

## 🔐 CORS Configuration

Enabled for development on:

- `http://localhost:3000` (React default)
- `http://localhost:5173` (Vite dev server)
- `*` (all origins for development)

For production, update `app.py`:

```python
origins = [
    "https://yourdomain.com"
]
```

---

## 📈 Future Enhancements

- [ ] PostgreSQL backend instead of Excel
- [ ] JSON-to-PDF report export
- [ ] Email notifications
- [ ] User authentication
- [ ] Recommended courses integration
- [ ] AI career path suggestions
- [ ] Peer matching system
- [ ] Trend analytics (CSV/charts export)

---

## 🐛 Troubleshooting

### spaCy Model Not Found

```bash
python -m spacy download en_core_web_sm
```

### CORS Error

Ensure backend is running on port 8000 and frontend on port 3000.

### Excel File Not Created

The backend auto-creates it on first API call. If issues persist:

```bash
cd backend
python -c "from excel_storage import ensure_excel_file_exists; ensure_excel_file_exists()"
```

### Port Already in Use

Backend on different port:

```bash
uvicorn app:app --reload --port 8001
```

Frontend on different port:

```bash
REACT_APP_API_URL=http://localhost:8001 PORT=3001 npm start
```

---

## 📝 Environment Variables

Create `.env` in `frontend/`:

```
REACT_APP_API_URL=http://localhost:8000
```

---

## 📄 License

Open source - Free to use and modify.

---

## 👨‍💻 Author

Built by Rayyan | AI Gap Analysis Project

---

## 💡 Support

For issues, feature requests, or improvements, please refer to the project structure and documentation above.

**Happy Analyzing! 🚀**
