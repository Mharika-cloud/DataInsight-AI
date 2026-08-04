import pandas as pd
import numpy as np

def clean_dataframe(df: pd.DataFrame) -> tuple[pd.DataFrame, dict]:
    summary = {
        "rows_removed": 0,
        "missing_filled": 0,
        "outliers_handled": 0
    }
    
    initial_rows = len(df)
    
    # 1. Handle Duplicates
    df.drop_duplicates(inplace=True)
    summary["rows_removed"] += (initial_rows - len(df))
    
    # 2. Handle Missing Values
    numerical_cols = df.select_dtypes(include=[np.number]).columns.tolist()
    categorical_cols = df.select_dtypes(include=['object', 'category']).columns.tolist()
    
    for col in numerical_cols:
        missing_count = int(df[col].isnull().sum())
        if missing_count > 0:
            median_val = df[col].median()
            df[col].fillna(median_val, inplace=True)
            summary["missing_filled"] += missing_count
            
    for col in categorical_cols:
        missing_count = int(df[col].isnull().sum())
        if missing_count > 0:
            mode_val = df[col].mode()[0] if not df[col].mode().empty else "Unknown"
            df[col].fillna(mode_val, inplace=True)
            summary["missing_filled"] += missing_count

    # 3. Handling Outliers (IQR Method - Capping)
    for col in numerical_cols:
        Q1 = df[col].quantile(0.25)
        Q3 = df[col].quantile(0.75)
        IQR = Q3 - Q1
        lower_bound = Q1 - 1.5 * IQR
        upper_bound = Q3 + 1.5 * IQR
        
        # Count outliers
        outliers = int(((df[col] < lower_bound) | (df[col] > upper_bound)).sum())
        summary["outliers_handled"] += outliers
        
        # Cap outliers
        df[col] = np.where(df[col] < lower_bound, lower_bound, df[col])
        df[col] = np.where(df[col] > upper_bound, upper_bound, df[col])
        
    return df, summary
