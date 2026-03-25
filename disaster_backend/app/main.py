from fastapi import FastAPI, UploadFile, File, Form, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session
import shutil
import os

from .database import SessionLocal, engine
from .models import Base, DisasterReport
from .schemas import ReportCreate, ReportResponse
from .services import calculate_priority
from .utils import compress_image, create_zip, UPLOAD_FOLDER

Base.metadata.create_all(bind=engine)

app = FastAPI()

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],  # Next.js default port
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Serve static files (uploaded images)
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
app.mount("/uploads", StaticFiles(directory=UPLOAD_FOLDER), name="uploads")

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/report/")
async def create_report(
    street_name: str = Form(...),
    total_people: int = Form(...),
    women: int = Form(...),
    pregnant: int = Form(...),
    children: int = Form(...),
    elderly: int = Form(...),
    water_level: str = Form(...),
    image: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    # Save image
    image_path = f"uploads/{image.filename}"
    with open(image_path, "wb") as buffer:
        shutil.copyfileobj(image.file, buffer)

    compress_image(image_path)

    # Calculate priority
    data = ReportCreate(
        street_name=street_name,
        total_people=total_people,
        women=women,
        pregnant=pregnant,
        children=children,
        elderly=elderly,
        water_level=water_level
    )

    score, severity = calculate_priority(data)

    report = DisasterReport(
        street_name=street_name,
        total_people=total_people,
        women=women,
        pregnant=pregnant,
        children=children,
        elderly=elderly,
        water_level=water_level,
        priority_score=score,
        severity=severity,
        image_path=image_path
    )

    db.add(report)
    db.commit()
    db.refresh(report)

    zip_path = create_zip(report.id, data.model_dump(), image_path)

    return {
        "message": "Report submitted successfully",
        "priority_score": score,
        "severity": severity,
        "zip_file": zip_path
    }

@app.get("/reports/", response_model=list[ReportResponse])
def get_reports(db: Session = Depends(get_db)):
    reports = db.query(DisasterReport).order_by(DisasterReport.priority_score.desc()).all()
    return [ReportResponse.model_validate(report) for report in reports]
