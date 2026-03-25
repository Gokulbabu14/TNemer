from sqlalchemy import Column, Integer, String
from .database import Base

class DisasterReport(Base):
    __tablename__ = "reports"

    id = Column(Integer, primary_key=True, index=True)
    street_name = Column(String)
    total_people = Column(Integer)
    women = Column(Integer)
    pregnant = Column(Integer)
    children = Column(Integer)
    elderly = Column(Integer)
    water_level = Column(String)
    priority_score = Column(Integer)
    severity = Column(String)
    image_path = Column(String)

