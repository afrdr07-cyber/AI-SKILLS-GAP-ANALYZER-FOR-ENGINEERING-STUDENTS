from typing import Dict, List


def calculate_match_percentage(matched_skills: List[str], required_skills: List[str]) -> float:
    """Calculate skill match percentage."""
    if not required_skills:
        return 0.0
    return (len(matched_skills) / len(required_skills)) * 100


def calculate_gap_percentage(match_percentage: float) -> float:
    """Calculate skill gap percentage."""
    return 100 - match_percentage


def determine_level(match_percentage: float) -> str:
    """
    Classify student level based on match percentage.
    0-40%: Beginner
    41-70%: Intermediate
    71-100%: Industry Ready
    """
    if match_percentage <= 40:
        return "Beginner"
    elif match_percentage <= 70:
        return "Intermediate"
    else:
        return "Industry Ready"


def get_improvement_suggestions(missing_skills: List[str], top_n: int = 5) -> List[str]:
    """
    Get top missing skills as improvement suggestions.
    Prioritize common/important skills.
    """
    # Priority mapping for common/important skills
    priority_skills = {
        "Python": 10,
        "Java": 9,
        "JavaScript": 8,
        "SQL": 9,
        "Web Development": 8,
        "Data Structures": 10,
        "Machine Learning": 7,
        "System Design": 8,
        "Git": 8,
        "REST API": 7,
        "React": 7,
        "Docker": 6,
        "AWS": 6,
        "Azure": 6,
        "MATLAB": 7,
        "CAD": 8,
        "AutoCAD": 7
    }
    
    # Score missing skills
    scored_skills = []
    for skill in missing_skills:
        priority = priority_skills.get(skill, 5)
        scored_skills.append((skill, priority))
    
    # Sort by priority (descending)
    scored_skills.sort(key=lambda x: x[1], reverse=True)
    
    # Return top N
    suggestions = [skill[0] for skill in scored_skills[:top_n]]
    return suggestions


def compare_students(students_data: List[Dict]) -> Dict:
    """
    Compare multiple students and return insights.
    """
    if not students_data:
        return {
            "total_students": 0,
            "average_match_percentage": 0,
            "average_gap_percentage": 0,
            "top_performer": None,
            "bottom_performer": None,
            "level_distribution": {}
        }
    
    match_percentages = [s.get("Match_Percentage", 0) for s in students_data]
    gap_percentages = [s.get("Gap_Percentage", 0) for s in students_data]
    levels = [s.get("Level", "Unknown") for s in students_data]
    
    # Calculate averages
    avg_match = sum(match_percentages) / len(match_percentages) if match_percentages else 0
    avg_gap = sum(gap_percentages) / len(gap_percentages) if gap_percentages else 0
    
    # Find top and bottom performers
    students_with_scores = [(s, s.get("Match_Percentage", 0)) for s in students_data]
    students_with_scores.sort(key=lambda x: x[1], reverse=True)
    
    top_performer = students_with_scores[0][0] if students_with_scores else None
    bottom_performer = students_with_scores[-1][0] if students_with_scores else None
    
    # Level distribution
    level_dist = {}
    for level in levels:
        level_dist[level] = level_dist.get(level, 0) + 1
    
    return {
        "total_students": len(students_data),
        "average_match_percentage": round(avg_match, 2),
        "average_gap_percentage": round(avg_gap, 2),
        "top_performer": {
            "name": top_performer.get("Name"),
            "score": top_performer.get("Match_Percentage")
        } if top_performer else None,
        "bottom_performer": {
            "name": bottom_performer.get("Name"),
            "score": bottom_performer.get("Match_Percentage")
        } if bottom_performer else None,
        "level_distribution": level_dist
    }


def get_branch_wise_comparison(students_data: List[Dict]) -> Dict:
    """
    Compare performance across different branches.
    """
    branch_data = {}
    
    for student in students_data:
        branch = student.get("Branch", "Unknown")
        
        if branch not in branch_data:
            branch_data[branch] = {
                "students": [],
                "average_match": 0,
                "total_students": 0
            }
        
        branch_data[branch]["students"].append(student)
        branch_data[branch]["total_students"] += 1
    
    # Calculate averages
    for branch, data in branch_data.items():
        match_scores = [s.get("Match_Percentage", 0) for s in data["students"]]
        avg_match = sum(match_scores) / len(match_scores) if match_scores else 0
        data["average_match"] = round(avg_match, 2)
    
    return branch_data


def find_common_missing_skills(students_data: List[Dict]) -> Dict:
    """
    Find skills that are most commonly missing across all students.
    """
    skill_missing_count = {}
    
    for student in students_data:
        missing_skills = student.get("Missing_Skills", "")
        
        # Parse comma-separated skills
        if isinstance(missing_skills, str):
            skills = [s.strip() for s in missing_skills.split(",") if s.strip()]
        else:
            skills = missing_skills if isinstance(missing_skills, list) else []
        
        for skill in skills:
            skill_missing_count[skill] = skill_missing_count.get(skill, 0) + 1
    
    # Sort by frequency
    sorted_skills = sorted(skill_missing_count.items(), key=lambda x: x[1], reverse=True)
    
    return {
        "most_common_missing_skills": {skill: count for skill, count in sorted_skills[:10]},
        "total_unique_missing_skills": len(skill_missing_count)
    }
