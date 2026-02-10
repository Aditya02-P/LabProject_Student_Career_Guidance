import os
import google.generativeai as genai
from dotenv import load_dotenv
import json
import re

load_dotenv()

# Configure Gemini API
genai.configure(api_key=os.getenv('GEMINI_API_KEY'))

def get_model():
    """Get Gemini model instance."""
    return genai.GenerativeModel('gemini-pro')

def extract_json_from_response(text):
    """Extract JSON from Gemini response text."""
    # Try to find JSON in code blocks
    json_match = re.search(r'```(?:json)?\s*([\s\S]*?)\s*```', text)
    if json_match:
        text = json_match.group(1)
    
    # Try to find JSON array or object
    json_match = re.search(r'(\[[\s\S]*\]|\{[\s\S]*\})', text)
    if json_match:
        text = json_match.group(1)
    
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        return None

def generate_career_roadmap(goal, profile_data):
    """
    Generate a career roadmap using Gemini AI.
    Returns nodes and edges compatible with React Flow.
    """
    model = get_model()
    
    current_degree = profile_data.get('degree', 'Computer Science')
    current_skills = profile_data.get('current_skills', [])
    skills_str = ', '.join(current_skills) if current_skills else 'None specified'
    
    prompt = f"""Create a step-by-step career roadmap for a {current_degree} student who wants to become a {goal}.

Current skills: {skills_str}

Generate a roadmap with 6-8 steps. Return ONLY a valid JSON object with this exact structure:
{{
    "nodes": [
        {{"id": "1", "data": {{"label": "Step Title"}}, "position": {{"x": 0, "y": 0}}}},
        {{"id": "2", "data": {{"label": "Step Title"}}, "position": {{"x": 0, "y": 100}}}}
    ],
    "edges": [
        {{"id": "e1-2", "source": "1", "target": "2", "animated": true}}
    ]
}}

Position nodes vertically with y increasing by 120 for each step. Keep x at 250 for a centered layout.
Make the steps practical and actionable for a student starting their career journey."""

    try:
        response = model.generate_content(prompt)
        result = extract_json_from_response(response.text)
        
        if result and 'nodes' in result and 'edges' in result:
            return result
        
        # Return default roadmap if parsing fails
        return get_default_roadmap(goal)
    except Exception as e:
        print(f"Gemini API error: {e}")
        return get_default_roadmap(goal)

def get_default_roadmap(goal):
    """Return a default roadmap structure."""
    return {
        "nodes": [
            {"id": "1", "data": {"label": "Learn Fundamentals"}, "position": {"x": 250, "y": 0}},
            {"id": "2", "data": {"label": "Build Projects"}, "position": {"x": 250, "y": 120}},
            {"id": "3", "data": {"label": "Learn Industry Tools"}, "position": {"x": 250, "y": 240}},
            {"id": "4", "data": {"label": "Get Certifications"}, "position": {"x": 250, "y": 360}},
            {"id": "5", "data": {"label": "Build Portfolio"}, "position": {"x": 250, "y": 480}},
            {"id": "6", "data": {"label": f"Apply for {goal} Roles"}, "position": {"x": 250, "y": 600}},
        ],
        "edges": [
            {"id": "e1-2", "source": "1", "target": "2", "animated": True},
            {"id": "e2-3", "source": "2", "target": "3", "animated": True},
            {"id": "e3-4", "source": "3", "target": "4", "animated": True},
            {"id": "e4-5", "source": "4", "target": "5", "animated": True},
            {"id": "e5-6", "source": "5", "target": "6", "animated": True},
        ]
    }

def analyze_job_trends(target_role):
    """
    Analyze job market trends for a target role using Gemini AI.
    Returns growth percentage, salary info, and top skills.
    """
    model = get_model()
    
    prompt = f"""Analyze the current job market trends for {target_role} position in 2025-2026.

Provide realistic and current market data. Return ONLY a valid JSON object with this exact structure:
{{
    "growth": "15%",
    "salary": {{
        "entry": "$65,000",
        "mid": "$95,000", 
        "senior": "$140,000"
    }},
    "top_skills": ["Skill 1", "Skill 2", "Skill 3", "Skill 4", "Skill 5"],
    "demand_by_industry": [
        {{"name": "Tech", "value": 40}},
        {{"name": "Finance", "value": 25}},
        {{"name": "Healthcare", "value": 20}},
        {{"name": "Other", "value": 15}}
    ],
    "salary_trend": [
        {{"year": "2024", "salary": 85000}},
        {{"year": "2025", "salary": 92000}},
        {{"year": "2026", "salary": 100000}}
    ],
    "summary": "Brief 2-3 sentence market outlook for this role."
}}

Make the data realistic for the {target_role} role in the current market."""

    try:
        response = model.generate_content(prompt)
        result = extract_json_from_response(response.text)
        
        if result and 'growth' in result:
            return result
        
        return get_default_trends(target_role)
    except Exception as e:
        print(f"Gemini API error: {e}")
        return get_default_trends(target_role)

def get_default_trends(target_role):
    """Return default job trends data."""
    return {
        "growth": "12%",
        "salary": {
            "entry": "$60,000",
            "mid": "$90,000",
            "senior": "$130,000"
        },
        "top_skills": ["Problem Solving", "Communication", "Technical Skills", "Teamwork", "Adaptability"],
        "demand_by_industry": [
            {"name": "Technology", "value": 35},
            {"name": "Finance", "value": 25},
            {"name": "Healthcare", "value": 20},
            {"name": "Consulting", "value": 12},
            {"name": "Other", "value": 8}
        ],
        "salary_trend": [
            {"year": "2024", "salary": 80000},
            {"year": "2025", "salary": 87000},
            {"year": "2026", "salary": 95000}
        ],
        "summary": f"The {target_role} field shows steady growth with increasing demand across industries. Strong technical and soft skills are essential for career advancement."
    }
