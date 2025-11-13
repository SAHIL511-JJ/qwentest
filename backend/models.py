from pydantic import BaseModel

class Project(BaseModel):
    name: str
    description: str

class Experience(BaseModel):
    role: str
    company: str
    duration: str
