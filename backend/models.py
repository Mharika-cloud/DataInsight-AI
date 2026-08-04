from pydantic import BaseModel
from typing import List, Dict, Any, Optional
from datetime import datetime

class DatasetResponse(BaseModel):
    id: int
    filename: str
    upload_time: datetime
    row_count: int
    col_count: int
    quality_score: Optional[float]
    profile_data: Optional[Dict[str, Any]]
    cleaning_summary: Optional[Dict[str, Any]]
    ai_insights: Optional[Dict[str, Any]]
    
    class Config:
        from_attributes = True

class CleanRequest(BaseModel):
    dataset_id: int
