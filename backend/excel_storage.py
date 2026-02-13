import pandas as pd
import os
from datetime import datetime
from openpyxl import Workbook
from openpyxl.utils.dataframe import dataframe_to_rows

EXCEL_FILE_PATH = "students_data.xlsx"
SHEET_NAME = "Students"

HEADERS = [
    "Student_ID",
    "Name",
    "Email",
    "College",
    "Branch",
    "Extracted_Skills",
    "Matched_Skills",
    "Missing_Skills",
    "Match_Percentage",
    "Gap_Percentage",
    "Level",
    "Timestamp"
]


def ensure_excel_file_exists():
    """Create Excel file with headers if it doesn't exist."""
    if not os.path.exists(EXCEL_FILE_PATH):
        wb = Workbook()
        ws = wb.active
        ws.title = SHEET_NAME
        
        # Write headers
        for col_num, header in enumerate(HEADERS, 1):
            ws.cell(row=1, column=col_num, value=header)
        
        wb.save(EXCEL_FILE_PATH)
        print(f"Excel file created at {EXCEL_FILE_PATH}")


def check_duplicate_email(email: str) -> bool:
    """Check if email already exists in Excel."""
    ensure_excel_file_exists()
    
    try:
        df = pd.read_excel(EXCEL_FILE_PATH, sheet_name=SHEET_NAME)
        if df.empty:
            return False
        return email.lower() in df['Email'].str.lower().values
    except Exception as e:
        print(f"Error checking duplicate email: {e}")
        return False


def add_student_record(student_data: dict) -> bool:
    """
    Add a new student record to Excel.
    Appends a new row without overwriting existing data.
    """
    ensure_excel_file_exists()
    
    # Check for duplicate email
    if check_duplicate_email(student_data['Email']):
        return False
    
    try:
        # Read existing data
        try:
            df = pd.read_excel(EXCEL_FILE_PATH, sheet_name=SHEET_NAME)
        except:
            df = pd.DataFrame(columns=HEADERS)
        
        # Prepare new record
        new_record = pd.DataFrame([{
            "Student_ID": student_data.get("Student_ID"),
            "Name": student_data.get("Name"),
            "Email": student_data.get("Email"),
            "College": student_data.get("College"),
            "Branch": student_data.get("Branch"),
            "Extracted_Skills": student_data.get("Extracted_Skills", ""),
            "Matched_Skills": student_data.get("Matched_Skills", ""),
            "Missing_Skills": student_data.get("Missing_Skills", ""),
            "Match_Percentage": student_data.get("Match_Percentage", 0),
            "Gap_Percentage": student_data.get("Gap_Percentage", 0),
            "Level": student_data.get("Level", "Unknown"),
            "Timestamp": student_data.get("Timestamp", datetime.now().isoformat())
        }])
        
        # Append new record
        df = pd.concat([df, new_record], ignore_index=True)
        
        # Save back to Excel
        df.to_excel(EXCEL_FILE_PATH, sheet_name=SHEET_NAME, index=False, engine='openpyxl')
        return True
        
    except Exception as e:
        print(f"Error adding student record: {e}")
        return False


def get_all_students():
    """Retrieve all student records from Excel."""
    ensure_excel_file_exists()
    
    try:
        df = pd.read_excel(EXCEL_FILE_PATH, sheet_name=SHEET_NAME)
        return df.to_dict(orient='records')
    except Exception as e:
        print(f"Error retrieving students: {e}")
        return []


def get_student_by_id(student_id: str):
    """Retrieve a specific student by ID."""
    ensure_excel_file_exists()
    
    try:
        df = pd.read_excel(EXCEL_FILE_PATH, sheet_name=SHEET_NAME)
        student = df[df['Student_ID'] == student_id]
        
        if student.empty:
            return None
        return student.iloc[0].to_dict()
    except Exception as e:
        print(f"Error retrieving student: {e}")
        return None


def get_leaderboard(limit: int = 10):
    """Get top students sorted by Match_Percentage."""
    ensure_excel_file_exists()
    
    try:
        df = pd.read_excel(EXCEL_FILE_PATH, sheet_name=SHEET_NAME)
        
        if df.empty:
            return []
        
        # Sort by Match_Percentage descending, limit results
        leaderboard = df.nlargest(limit, 'Match_Percentage')
        return leaderboard.to_dict(orient='records')
    except Exception as e:
        print(f"Error retrieving leaderboard: {e}")
        return []


def get_students_by_branch(branch: str):
    """Get all students from a specific branch."""
    ensure_excel_file_exists()
    
    try:
        df = pd.read_excel(EXCEL_FILE_PATH, sheet_name=SHEET_NAME)
        
        if df.empty:
            return []
        
        filtered = df[df['Branch'].str.lower() == branch.lower()]
        return filtered.to_dict(orient='records')
    except Exception as e:
        print(f"Error filtering by branch: {e}")
        return []


def get_analytics():
    """Get analytics: average scores, missing skills, etc."""
    ensure_excel_file_exists()
    
    try:
        df = pd.read_excel(EXCEL_FILE_PATH, sheet_name=SHEET_NAME)
        
        if df.empty:
            return {
                "total_students": 0,
                "average_match_percentage": 0,
                "average_gap_percentage": 0
            }
        
        return {
            "total_students": len(df),
            "average_match_percentage": round(df['Match_Percentage'].mean(), 2),
            "average_gap_percentage": round(df['Gap_Percentage'].mean(), 2),
            "level_distribution": df['Level'].value_counts().to_dict()
        }
    except Exception as e:
        print(f"Error calculating analytics: {e}")
        return {}
