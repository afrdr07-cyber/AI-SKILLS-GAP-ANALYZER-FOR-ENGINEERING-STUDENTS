from fastapi import FastAPI, File, UploadFile, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import uuid
from datetime import datetime
import os
import shutil

from skill_extractor import extract_and_analyze_resume
from skill_comparator import (
    calculate_gap_percentage, 
    determine_level, 
    get_improvement_suggestions,
    compare_students,
    get_branch_wise_comparison,
    find_common_missing_skills
)
from excel_storage import (
    add_student_record,
    get_all_students,
    get_student_by_id,
    get_leaderboard,
    get_students_by_branch,
    get_analytics,
    ensure_excel_file_exists
)

# Initialize FastAPI app
app = FastAPI(
    title="SkillGap AI - Engineering Skill Analyzer",
    description="Analyze skill gaps in engineering students' resumes",
    version="1.0.0"
)

# Configure CORS
origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:5173",
    "*"  # Allow all for development
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create temp uploads folder
UPLOAD_FOLDER = "temp_uploads"
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)


@app.on_event("startup")
async def startup_event():
    """Initialize Excel file on startup."""
    ensure_excel_file_exists()
    print("✓ Excel database initialized")


@app.get("/")
async def root():
    """Welcome endpoint."""
    return {
        "message": "SkillGap AI Analyzer API",
        "version": "1.0.0",
        "status": "running"
    }


@app.get("/health")
async def health():
    """Health check endpoint."""
    return {"status": "healthy"}


@app.post("/upload_resume")
async def upload_resume(
    file: UploadFile = File(...),
    name: str = Form(...),
    email: str = Form(...),
    college: str = Form(...),
    branch: str = Form(...)
):
    """
    Upload resume and analyze skill gap.
    
    Parameters:
    - file: Resume file (PDF, DOCX, or TXT)
    - name: Student name
    - email: Student email
    - college: College name
    - branch: Engineering branch (CSE, ECE, Mechanical, Civil, IT)
    
    Returns: Analysis results with extracted skills, matches, and score
    """
    
    try:
        # Validate file type
        allowed_types = ["pdf", "docx", "doc", "txt"]
        file_extension = file.filename.split(".")[-1].lower()
        
        if file_extension not in allowed_types:
            raise HTTPException(
                status_code=400,
                detail=f"File type not supported. Allowed: {', '.join(allowed_types)}"
            )
        
        # Save uploaded file temporarily
        file_path = os.path.join(UPLOAD_FOLDER, file.filename)
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        
        # Extract and analyze
        analysis = extract_and_analyze_resume(file_path, file_extension, branch)
        
        if not analysis["success"]:
            raise HTTPException(status_code=400, detail=analysis["error"])
        
        # Generate Student ID
        student_id = str(uuid.uuid4())
        
        # Calculate metrics
        match_percentage = analysis["match_percentage"]
        gap_percentage = calculate_gap_percentage(match_percentage)
        level = determine_level(match_percentage)
        suggestions = get_improvement_suggestions(analysis["missing_skills"])
        
        # Prepare data for storage
        student_data = {
            "Student_ID": student_id,
            "Name": name,
            "Email": email.lower(),
            "College": college,
            "Branch": branch,
            "Extracted_Skills": ", ".join(analysis["extracted_skills"]),
            "Matched_Skills": ", ".join(analysis["matched_skills"]),
            "Missing_Skills": ", ".join(analysis["missing_skills"]),
            "Match_Percentage": match_percentage,
            "Gap_Percentage": gap_percentage,
            "Level": level,
            "Timestamp": datetime.now().isoformat()
        }
        
        # Store in Excel
        success = add_student_record(student_data)
        
        if not success:
            raise HTTPException(
                status_code=400,
                detail="Email already exists in database"
            )
        
        # Clean up temp file
        os.remove(file_path)
        
        return {
            "success": True,
            "student_id": student_id,
            "name": name,
            "email": email,
            "branch": branch,
            "analysis": {
                "total_required_skills": analysis["total_required"],
                "total_extracted_skills": analysis["total_extracted"],
                "total_matched_skills": analysis["total_matched"],
                "match_percentage": match_percentage,
                "gap_percentage": gap_percentage,
                "level": level
            },
            "extracted_skills": analysis["extracted_skills"],
            "matched_skills": analysis["matched_skills"],
            "missing_skills": analysis["missing_skills"],
            "improvement_suggestions": suggestions,
            "timestamp": student_data["Timestamp"]
        }
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/student/{student_id}")
async def get_student(student_id: str):
    """Get detailed information for a specific student."""
    try:
        student = get_student_by_id(student_id)
        
        if not student:
            raise HTTPException(status_code=404, detail="Student not found")
        
        return {
            "success": True,
            "student": student
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/all_students")
async def get_all_students_endpoint():
    """Get all students."""
    try:
        students = get_all_students()
        return {
            "success": True,
            "total_students": len(students),
            "students": students
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/leaderboard")
async def get_leaderboard_endpoint(limit: int = 10):
    """Get top students leaderboard."""
    try:
        leaderboard = get_leaderboard(limit)
        return {
            "success": True,
            "leaderboard": leaderboard,
            "count": len(leaderboard)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/students/branch/{branch}")
async def filter_by_branch(branch: str):
    """Get students filtered by branch."""
    try:
        students = get_students_by_branch(branch)
        return {
            "success": True,
            "branch": branch,
            "students": students,
            "count": len(students)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/compare")
async def compare_all():
    """Get comparison analysis of all students."""
    try:
        all_students = get_all_students()
        
        if not all_students:
            return {
                "success": True,
                "message": "No students found",
                "comparison": None
            }
        
        comparison = compare_students(all_students)
        branch_wise = get_branch_wise_comparison(all_students)
        common_missing = find_common_missing_skills(all_students)
        
        return {
            "success": True,
            "overall_comparison": comparison,
            "branch_wise_comparison": branch_wise,
            "skill_insights": common_missing
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/analytics")
async def get_analytics_endpoint():
    """Get overall analytics and statistics."""
    try:
        analytics = get_analytics()
        all_students = get_all_students()
        
        # Get additional insights
        branch_comparison = get_branch_wise_comparison(all_students) if all_students else {}
        
        # Calculate level breakdown
        level_breakdown = {}
        if all_students:
            for student in all_students:
                level = student.get("Level", "Unknown")
                level_breakdown[level] = level_breakdown.get(level, 0) + 1
        
        return {
            "success": True,
            "summary": analytics,
            "level_breakdown": level_breakdown,
            "branch_performance": {
                branch: data["average_match"] 
                for branch, data in branch_comparison.items()
            }
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/branches")
async def get_branches():
    """Get list of available branches."""
    branches = ["CSE", "ECE", "Mechanical", "Civil", "IT"]
    return {
        "success": True,
        "branches": branches
    }


# Error handlers
@app.exception_handler(HTTPException)
async def http_exception_handler(request, exc):
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "success": False,
            "error": exc.detail
        }
    )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)
