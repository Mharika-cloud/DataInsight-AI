from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
from sqlalchemy.orm import Session
from fastapi.responses import FileResponse
import pandas as pd
import shutil
import os
import json
from datetime import datetime
from database import get_db, DatasetModel
from models import DatasetResponse, CleanRequest
from services.analyzer import profile_dataframe
from services.cleaner import clean_dataframe
from services.insights import generate_insights

router = APIRouter(prefix="/api/data", tags=["data"])

@router.post("/upload", response_model=DatasetResponse)
async def upload_dataset(file: UploadFile = File(...), db: Session = Depends(get_db)):
    if not file.filename.endswith(".csv"):
        raise HTTPException(status_code=400, detail="Only CSV files are supported")
        
    filepath = f"./data/{int(datetime.utcnow().timestamp())}_{file.filename}"
    with open(filepath, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
        
    try:
        df = pd.read_csv(filepath)
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to read CSV: {str(e)}")
        
    # Profile data
    profile = profile_dataframe(df)
    
    # Generate insights
    insights = generate_insights(df, profile["quality_score"])
    
    dataset_entry = DatasetModel(
        filename=file.filename,
        original_filepath=filepath,
        row_count=profile["row_count"],
        col_count=profile["col_count"],
        quality_score=profile["quality_score"],
        profile_data=profile,
        ai_insights=insights
    )
    
    db.add(dataset_entry)
    db.commit()
    db.refresh(dataset_entry)
    
    return dataset_entry

@router.post("/clean", response_model=DatasetResponse)
async def clean_dataset(request: CleanRequest, db: Session = Depends(get_db)):
    dataset = db.query(DatasetModel).filter(DatasetModel.id == request.dataset_id).first()
    if not dataset:
        raise HTTPException(status_code=404, detail="Dataset not found")
        
    try:
        df = pd.read_csv(dataset.original_filepath)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to read CSV: {str(e)}")
        
    cleaned_df, summary = clean_dataframe(df)
    
    cleaned_filepath = dataset.original_filepath.replace(".csv", "_cleaned.csv")
    cleaned_df.to_csv(cleaned_filepath, index=False)
    
    # Re-profile
    new_profile = profile_dataframe(cleaned_df)
    new_insights = generate_insights(cleaned_df, new_profile["quality_score"])
    
    dataset.cleaned_filepath = cleaned_filepath
    dataset.cleaning_summary = summary
    dataset.profile_data = new_profile
    dataset.quality_score = new_profile["quality_score"]
    dataset.ai_insights = new_insights
    
    db.commit()
    db.refresh(dataset)
    
    return dataset

@router.get("/history", response_model=list[DatasetResponse])
async def get_history(db: Session = Depends(get_db)):
    datasets = db.query(DatasetModel).order_by(DatasetModel.upload_time.desc()).all()
    return datasets

@router.get("/{dataset_id}", response_model=DatasetResponse)
async def get_dataset(dataset_id: int, db: Session = Depends(get_db)):
    dataset = db.query(DatasetModel).filter(DatasetModel.id == dataset_id).first()
    if not dataset:
        raise HTTPException(status_code=404, detail="Dataset not found")
    return dataset

@router.get("/{dataset_id}/data")
async def get_dataset_data(dataset_id: int, rows: int = 100, db: Session = Depends(get_db)):
    dataset = db.query(DatasetModel).filter(DatasetModel.id == dataset_id).first()
    if not dataset:
        raise HTTPException(status_code=404, detail="Dataset not found")
        
    filepath = dataset.cleaned_filepath if dataset.cleaned_filepath else dataset.original_filepath
    try:
        df = pd.read_csv(filepath, nrows=rows)
        # NaN values break JSON serialization, fill them with None
        df = df.where(pd.notnull(df), None)
        return {"data": df.to_dict(orient="records")}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to read data: {str(e)}")
        
@router.get("/{dataset_id}/download")
async def download_dataset(dataset_id: int, db: Session = Depends(get_db)):
    dataset = db.query(DatasetModel).filter(DatasetModel.id == dataset_id).first()
    if not dataset:
        raise HTTPException(status_code=404, detail="Dataset not found")
    
    filepath = dataset.cleaned_filepath if dataset.cleaned_filepath else dataset.original_filepath
    if not os.path.exists(filepath):
        raise HTTPException(status_code=404, detail="File not found on server")
        
    filename = os.path.basename(filepath)
    return FileResponse(path=filepath, filename=filename, media_type='text/csv')
