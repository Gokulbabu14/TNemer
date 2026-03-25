from pydantic import BaseModel
from typing import Optional

class ReportCreate(BaseModel):
    street_name: str
    total_people: int
    women: int
    pregnant: int
    children: int
    elderly: int
    water_level: str

class ReportResponse(BaseModel):
    id: int
    street_name: str
    total_people: int
    women: int
    pregnant: int
    children: int
    elderly: int
    water_level: str
    priority_score: int
    severity: str
    image_path: str

    class Config:
        from_attributes = True
