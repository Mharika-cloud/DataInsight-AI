import pandas as pd
import numpy as np

def generate_insights(df: pd.DataFrame, quality_score: float) -> dict:
    insights = []
    recommendations = []
    
    row_count, col_count = df.shape
    
    if row_count == 0:
        return {"summary": "Empty dataset", "findings": [], "recommendations": []}
        
    # 1. Dataset Summary Insight
    insights.append(f"The dataset contains {row_count} records and {col_count} features.")
    
    # 2. Quality Score Insight
    if quality_score < 70:
        recommendations.append({
            "text": f"Data quality is poor ({quality_score}%). Extensive cleaning is recommended.",
            "reason": "Low quality data directly leads to inaccurate analysis and biased ML models. Missing values or duplicates dominate this dataset."
        })
    elif quality_score < 90:
        recommendations.append({
            "text": f"Data quality is acceptable ({quality_score}%), but some minor issues exist.",
            "reason": "Addressing the remaining missing values or minor anomalies will improve overall statistical confidence."
        })
    else:
        recommendations.append({
            "text": f"Data quality is excellent ({quality_score}%).",
            "reason": "High-quality datasets reduce the risk of false conclusions and model overfitting."
        })
        
    numerical_cols = df.select_dtypes(include=[np.number]).columns.tolist()
    categorical_cols = df.select_dtypes(include=['object', 'category']).columns.tolist()
    
    # 3. Categorical Patterns
    for col in categorical_cols:
        if df[col].nunique() < 10 and not df[col].empty:
            mode_val = df[col].mode()
            if not mode_val.empty:
                top_category = mode_val[0]
                count = int((df[col] == top_category).sum())
                percentage = (count / row_count) * 100
                if percentage > 40:
                    insights.append(f"'{top_category}' dominates the '{col}' column, contributing to {percentage:.1f}% of the records.")
    
    # 4. Numerical Patterns (Correlation and Skewness)
    if len(numerical_cols) >= 2:
        # Ignore non-numeric correlations
        corr_matrix = df[numerical_cols].corr()
        for i in range(len(numerical_cols)):
            for j in range(i+1, len(numerical_cols)):
                col1 = numerical_cols[i]
                col2 = numerical_cols[j]
                correlation = corr_matrix.loc[col1, col2]
                
                if pd.notna(correlation):
                    if correlation > 0.7:
                        insights.append(f"Strong positive correlation ({correlation:.2f}) observed between '{col1}' and '{col2}'.")
                        recommendations.append({
                            "text": f"Consider combining or removing either '{col1}' or '{col2}'.",
                            "reason": f"They have a high positive correlation ({correlation:.2f}). Multicollinearity can cause issues in predictive models."
                        })
                    elif correlation < -0.7:
                        insights.append(f"Strong negative correlation ({correlation:.2f}) observed between '{col1}' and '{col2}'.")
    
    # 5. Outlier Insights
    for col in numerical_cols:
        Q1 = df[col].quantile(0.25)
        Q3 = df[col].quantile(0.75)
        IQR = Q3 - Q1
        outliers = int(((df[col] < Q1 - 1.5 * IQR) | (df[col] > Q3 + 1.5 * IQR)).sum())
        if outliers > 0:
            percentage = (outliers / row_count) * 100
            if percentage > 5:
                recommendations.append({
                    "text": f"'{col}' has a significant number of outliers ({percentage:.1f}%).",
                    "reason": "Outliers can severely distort mean values and variance, leading to skewed visualizations and poor machine learning performance. Use the auto-cleaning tool to cap them."
                })
                
    # Remove duplicates from recommendations if any
    seen_texts = set()
    unique_recommendations = []
    for rec in recommendations:
        if rec["text"] not in seen_texts:
            seen_texts.add(rec["text"])
            unique_recommendations.append(rec)
            
    return {
        "summary": "Data Profiling & Insights Report",
        "findings": insights[:10],
        "recommendations": unique_recommendations[:5]
    }
