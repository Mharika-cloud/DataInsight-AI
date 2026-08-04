import pandas as pd
import numpy as np

def profile_dataframe(df: pd.DataFrame) -> dict:
    row_count, col_count = df.shape
    
    missing_values = df.isnull().sum().to_dict()
    total_missing = int(df.isnull().sum().sum())
    missing_percentage = (total_missing / (row_count * col_count)) * 100 if row_count * col_count > 0 else 0
    
    duplicate_rows = int(df.duplicated().sum())
    
    numerical_cols = df.select_dtypes(include=[np.number]).columns.tolist()
    categorical_cols = df.select_dtypes(include=['object', 'category']).columns.tolist()
    
    columns_info = []
    for col in df.columns:
        col_type = str(df[col].dtype)
        unique_vals = int(df[col].nunique())
        missing_count = int(df[col].isnull().sum())
        
        info = {
            "name": col,
            "type": col_type,
            "unique": unique_vals,
            "missing": missing_count
        }
        
        if col in numerical_cols:
            info["mean"] = float(df[col].mean()) if not pd.isnull(df[col].mean()) else None
            info["min"] = float(df[col].min()) if not pd.isnull(df[col].min()) else None
            info["max"] = float(df[col].max()) if not pd.isnull(df[col].max()) else None
        
        columns_info.append(info)
        
    # Calculate Data Quality Score (0-100)
    # Penalize for missing values and duplicates
    missing_penalty = min(missing_percentage * 2, 50) # Max 50 points penalty for missing
    duplicate_penalty = min((duplicate_rows / row_count) * 100 * 2 if row_count > 0 else 0, 50) # Max 50 points
    
    quality_score = max(0, 100 - missing_penalty - duplicate_penalty)
    
    return {
        "row_count": row_count,
        "col_count": col_count,
        "missing_values_total": total_missing,
        "missing_percentage": missing_percentage,
        "duplicate_rows": duplicate_rows,
        "numerical_columns": numerical_cols,
        "categorical_columns": categorical_cols,
        "columns_info": columns_info,
        "quality_score": round(quality_score, 1)
    }
