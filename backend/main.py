from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from models import Project, Experience

app = FastAPI()

# Allow frontend (Next.js on localhost:3000) to access backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # You can restrict later to ["http://localhost:3000"]
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Temporary data until you connect real database
projects = [
    Project(name="Portfolio Website", description="Full-stack portfolio using Next.js and FastAPI"),
    Project(name="Task Manager", description="Python-based task management app"),
]

skills = ["Python", "JavaScript", "FastAPI", "React"]

experience = [
    Experience(role="Intern", company="Ekam Apps", duration="2025"),
]

@app.get("/")
def home():
    return {"message": "FastAPI backend is running"}

@app.get("/projects")
def get_projects():
    return projects

@app.get("/skills")
def get_skills():
    return skills

@app.get("/experience")
def get_experience():
    return experience
