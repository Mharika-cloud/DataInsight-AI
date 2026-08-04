from sqlalchemy import create_engine, Column, Integer, String, Float, DateTime, Text, JSON
from sqlalchemy.orm import sessionmaker
from sqlalchemy.ext.declarative import declarative_base
from datetime import datetime
import os

DATABASE_URL = "sqlite:///./data/datainsight.db"

# Ensure data directory exists
os.makedirs("./data", exist_ok=True)

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

class DatasetModel(Base):
    __tablename__ = "datasets"

    id = Column(Integer, primary_key=True, index=True)
    filename = Column(String, index=True)
    original_filepath = Column(String)
    cleaned_filepath = Column(String, nullable=True)
    upload_time = Column(DateTime, default=datetime.utcnow)
    row_count = Column(Integer)
    col_count = Column(Integer)
    quality_score = Column(Float, nullable=True)
    profile_data = Column(JSON, nullable=True)
    cleaning_summary = Column(JSON, nullable=True)
    ai_insights = Column(JSON, nullable=True)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Create tables
Base.metadata.create_all(bind=engine)
