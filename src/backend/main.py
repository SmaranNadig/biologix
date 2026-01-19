from fastapi import FastAPI, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import joblib
import os
import sys
import pandas as pd
from typing import List, Optional
from .schemas import IncidentRequest, IncidentResponse
from bertopic import BERTopic
import json
import tempfile
import shutil
from pathlib import Path

# Add project root to path
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')))

from src.pipeline.enhanced_analyzer import EnhancedIncidentAnalyzer

app = FastAPI(
    title="BioLogix Enhanced API",
    version="2.0",
    description="AI-Driven NLP Analyzer for Biosafety Incident Reporting with Comprehensive Analysis"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global analyzer
ANALYZER = None

# Temporary storage for uploaded files
UPLOAD_DIR = Path("temp_uploads")
UPLOAD_DIR.mkdir(exist_ok=True)
CURRENT_USER_DATA = None  # Path to currently uploaded CSV

def get_active_data_source() -> tuple[pd.DataFrame, str]:
    """
    Returns the active data source (uploaded or training data)
    Returns: (dataframe, source_name)
    """
    global CURRENT_USER_DATA
    
    if CURRENT_USER_DATA and os.path.exists(CURRENT_USER_DATA):
        df = pd.read_csv(CURRENT_USER_DATA)
        return df, "user_uploaded"
    else:
        df = pd.read_csv("data/synthetic_biosafety_incidents.csv")
        return df, "training_data"

@app.on_event("startup")
def load_models():
    global ANALYZER
    try:
        severity_model = joblib.load("models/severity_model.pkl")
        root_cause_model = joblib.load("models/root_cause_model.pkl")
        
        # Try to load topic model
        topic_model = None
        try:
            topic_model = BERTopic.load("models/bertopic_model")
            print("✓ Topic model loaded")
        except:
            print("⚠ Topic model not available")
        
        ANALYZER = EnhancedIncidentAnalyzer(severity_model, root_cause_model, topic_model)
        print("✓ Enhanced Analyzer initialized successfully")
    except Exception as e:
        print(f"✗ Error loading models: {e}")

@app.post("/predict")
def predict_incident(request: IncidentRequest):
    """
    Comprehensive incident analysis endpoint
    Returns detailed structured report with recommendations
    """
    if ANALYZER is None:
        raise HTTPException(status_code=503, detail="Models not loaded")
    
    try:
        # Generate comprehensive analysis
        report = ANALYZER.analyze_incident(request.text)
        return report
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Analysis error: {str(e)}")

@app.post("/predict/simple", response_model=IncidentResponse)
def predict_simple(request: IncidentRequest):
    """
    Simple prediction endpoint (backward compatibility)
    Returns basic severity and root cause
    """
    if ANALYZER is None:
        raise HTTPException(status_code=503, detail="Models not loaded")
    
    cleaned_text = request.text.lower().strip()
    
    severity = ANALYZER.severity_model.predict([cleaned_text])[0]
    root_cause = ANALYZER.root_cause_model.predict([cleaned_text])[0]
    
    return IncidentResponse(
        severity=severity,
        root_cause=root_cause,
        entities={}
    )

@app.get("/")
def root():
    return {
        "message": "BioLogix Enhanced NLP API",
        "version": "2.0",
        "endpoints": {
            "/predict": "Comprehensive incident analysis",
            "/predict/simple": "Basic severity and root cause prediction",
            "/docs": "API documentation"
        },
        "status": "operational" if ANALYZER else "models not loaded"
    }

@app.get("/health")
def health_check():
    return {
        "status": "healthy" if ANALYZER else "unhealthy",
        "models_loaded": ANALYZER is not None,
        "topic_model_available": ANALYZER.topic_model is not None if ANALYZER else False
    }

@app.get("/analytics/metrics")
def get_metrics():
    try:
        df, source = get_active_data_source()
        # Handle both column naming conventions
        severity_col = 'Severity_Level' if 'Severity_Level' in df.columns else 'Severity'
        ppe_col = 'PPE_Compliance' if 'PPE_Compliance' in df.columns else 'PPE_Compliance'
        
        return {
            "totalIncidents": len(df),
            "highSeverity": len(df[df[severity_col].str.contains('High', case=False, na=False)]),
            "nonCompliantPPE": len(df[df[ppe_col].str.contains('non-compliant', case=False, na=False)]),
            "bsl3Incidents": len(df[df['BSL_Level'] == 'BSL-3']),
            "dataSource": source  # NEW: Tell frontend which data we're showing
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/analytics/incident-stats")
def get_incident_stats():
    """Get overall incident statistics"""
    try:
        df, source = get_active_data_source()
        
        # Handle both column naming conventions
        severity_col = 'Severity_Level' if 'Severity_Level' in df.columns else 'Severity'
        incident_type_col = 'Incident_Type' if 'Incident_Type' in df.columns else 'Type'
        
        return {
            "total": len(df),
            "byType": df[incident_type_col].value_counts().to_dict() if incident_type_col in df.columns else {},
            "bySeverity": df[severity_col].value_counts().to_dict() if severity_col in df.columns else {},
            "dataSource": source
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/analytics/severity-distribution")
def get_severity_distribution():
    try:
        df, _ = get_active_data_source()
        severity_col = 'Severity_Level' if 'Severity_Level' in df.columns else 'Severity'
        dist = df[severity_col].value_counts().to_dict()
        return [{"name": k, "value": v} for k, v in dist.items()]
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/analytics/root-causes")
def get_root_causes():
    try:
        df, _ = get_active_data_source()
        dist = df['Root_Cause'].value_counts().head(5).to_dict()
        return [{"name": k, "value": v} for k, v in dist.items()]
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/analytics/trends")
def get_trends():
    try:
        df, _ = get_active_data_source()
        date_col = 'Timestamp_Analyzed' if 'Timestamp_Analyzed' in df.columns else 'Date_Reported'
        df[date_col] = pd.to_datetime(df[date_col])
        daily = df.groupby(df[date_col].dt.date).size().reset_index(name='count')
        daily = daily.sort_values(date_col).tail(30) # Last 30 days
        daily[date_col] = pd.to_datetime(daily[date_col])
        return [{"date": row[date_col].strftime('%Y-%m-%d'), "count": row['count']} for _, row in daily.iterrows()]
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/topics/info")
def get_topic_info():
    """
    Get topic statistics.
    For uploaded data: uses trained BERTopic model to classify documents.
    For default: returns pre-computed training topics.
    """
    def generate_human_title(topic_name: str, topic_id: int) -> str:
        """Convert technical topic name to human-readable title"""
        if topic_id == -1:
            return "Outliers & Unique Cases"
        
        # Extract keywords (remove Topic ID prefix)
        parts = topic_name.split('_')[1:6]  # Get first 5 keywords after ID
        
        # Clean and capitalize
        cleaned = []
        for part in parts:
            # Handle common abbreviations
            if part.upper() in ['BSL', 'PPE', 'HIV', 'COVID']:
                cleaned.append(part.upper())
            elif len(part) <= 3:
                cleaned.append(part.upper())
            else:
                cleaned.append(part.capitalize())
        
        # Create title
        if len(cleaned) >= 3:
            return f"{' '.join(cleaned[:3])} Related Incidents"
        elif len(cleaned) == 2:
            return f"{cleaned[0]} & {cleaned[1]} Incidents"
        elif len(cleaned) == 1:
            return f"{cleaned[0]} Incidents"
        else:
            return f"Topic {topic_id} Incidents"
    
    try:
        global CURRENT_USER_DATA
        
        # User Data Uploaded - Use BERTopic to classify
        if CURRENT_USER_DATA and os.path.exists(CURRENT_USER_DATA) and ANALYZER and ANALYZER.topic_model:
            try:
                df = pd.read_csv(CURRENT_USER_DATA)
                text_col = 'Incident_Text' if 'Incident_Text' in df.columns else 'Text'
                
                if text_col in df.columns:
                    # Transform uploaded documents using trained model
                    texts = df[text_col].astype(str).tolist()
                    topics, _ = ANALYZER.topic_model.transform(texts)
                    
                    # Count topic frequencies
                    topic_counts = pd.Series(topics).value_counts().reset_index()
                    topic_counts.columns = ['Topic', 'Count']
                    
                    # Get topic names from model
                    model_topic_info = ANALYZER.topic_model.get_topic_info()
                    result = pd.merge(topic_counts, model_topic_info[['Topic', 'Name']], on='Topic', how='left')
                    
                    # Calculate percentages
                    total = result['Count'].sum()
                    result['Percentage'] = (result['Count'] / total * 100).round(2).astype(str) + '%'
                    result = result.sort_values('Count', ascending=False)
                    result['Name'] = result['Name'].fillna(result['Topic'].apply(lambda x: f"Topic_{x}"))
                    
                    # Add human-readable titles
                    result['HumanTitle'] = result.apply(
                        lambda row: generate_human_title(row['Name'], row['Topic']), 
                        axis=1
                    )
                    
                    return result.to_dict(orient='records')
                    
            except Exception as e:
                print(f"Error processing uploaded data: {e}")

        # Default: Return pre-computed training topics
        topic_path = "models/topic_info.csv"
        if os.path.exists(topic_path):
            topic_info = pd.read_csv(topic_path)
            total = topic_info['Count'].sum()
            topic_info['Percentage'] = (topic_info['Count'] / total * 100).round(2).astype(str) + '%'
            
            #Add human-readable titles
            topic_info['HumanTitle'] = topic_info.apply(
                lambda row: generate_human_title(row['Name'], row['Topic']),
                axis=1
            )
            
            return topic_info.to_dict(orient='records')
        else:
            return []
            
    except Exception as e:
        print(f"Error serving topic info: {e}")
        return []

@app.get("/analytics/grounding-stats")
def get_grounding_stats():
    # Return dummy/default stats if Analyzer isn't loaded helps dashboard load
    if ANALYZER is None:
        return {
            "total_citations": 0,
            "verified_claims": 0,
            "verification_rate": 0.0,
            "sources": []
        }
    return ANALYZER.grounding.get_stats()

@app.post("/analytics/upload")
async def upload_user_data(file: UploadFile = File(...)):
    """
    Upload user's own incident data CSV file
    """
    global CURRENT_USER_DATA
    
    print(f"\n{'='*60}")
    print(f"📁 UPLOAD ATTEMPT: {file.filename}")
    print(f"{'='*60}")
    
    # Validate file type
    if not file.filename.endswith('.csv'):
        raise HTTPException(status_code=400, detail="Only CSV files are allowed")
    
    file_path = UPLOAD_DIR / f"user_data_{file.filename}"
    
    try:
        # Save uploaded file
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        print(f"✓ File saved to {file_path}")
        
        # Try reading with UTF-8 first, then Latin-1
        try:
            df = pd.read_csv(file_path, encoding='utf-8')
            print(f"✓ Read with UTF-8 encoding")
        except UnicodeDecodeError:
            try:
                df = pd.read_csv(file_path, encoding='latin1')
                print(f"✓ Read with Latin-1 encoding")
            except Exception as e:
                print(f"✗ Encoding error: {e}")
                raise HTTPException(status_code=400, detail="Unable to read CSV file. Unknown encoding.")
        except pd.errors.ParserError as e:
            print(f"✗ Parser error: {e}")
            raise HTTPException(status_code=400, detail="Invalid CSV format. Please check for broken rows or delimiters.")
            
        print(f"✓ CSV loaded: {len(df)} rows, {len(df.columns)} columns")
        print(f"📋 Original columns: {list(df.columns)}")
        
        # Clean column names (strip whitespace)
        df.columns = df.columns.str.strip()
        
        # Column mapping for flexibility
        column_mapping = {
            'Incident Text': 'Incident_Text',
            'Text': 'Incident_Text',
            'Description': 'Incident_Text',
            'Summary': 'Incident_Text',  # Added for dummy data
            'Severity Level': 'Severity',
            'Severity_Level': 'Severity',
            'Root Cause': 'Root_Cause',
            'PPE Compliance': 'PPE_Compliance',
            'PPE Status': 'PPE_Compliance',
            'BSL Level': 'BSL_Level',
            'BSL': 'BSL_Level',
            'Date Reported': 'Date_Reported',
            'Date': 'Date_Reported',
            'Timestamp_Analyzed': 'Date_Reported',  # Added for dummy data
            'Incident Type': 'Incident_Type',
            'Type': 'Incident_Type'
        }
        
        # Rename columns if they exist in mapping
        df = df.rename(columns=column_mapping)
        print(f"✓ After mapping: {list(df.columns)}")
        
        # Check for required columns
        required_columns = ['Incident_Text', 'Severity', 'Root_Cause', 'PPE_Compliance', 'BSL_Level', 'Date_Reported']
        missing_columns = [col for col in required_columns if col not in df.columns]
        
        if missing_columns:
            print(f"✗ MISSING COLUMNS: {missing_columns}")
            print(f"  Required: {required_columns}")
            print(f"  Found: {list(df.columns)}")
            os.remove(file_path)  # Clean up invalid file
            raise HTTPException(
                status_code=400, 
                detail=f"Missing columns: {', '.join(missing_columns)}. Your file has: {', '.join(list(df.columns)[:10])}"
            )
        
        print(f"✓ All required columns present")
        
        # Save standardized version back to file
        df.to_csv(file_path, index=False)
        
        # Set as current data source
        CURRENT_USER_DATA = str(file_path)
        
        print(f"✓ UPLOAD SUCCESS!")
        print(f"{'='*60}\n")
        
        return {
            "message": "File uploaded successfully",
            "filename": file.filename,
            "records": len(df),
            "columns": list(df.columns)
        }
    
    except HTTPException:
        print(f"{'='*60}\n")
        raise  # Re-raise HTTP exceptions (400s)
    except pd.errors.EmptyDataError:
        if os.path.exists(file_path): os.remove(file_path)
        print(f"✗ Empty CSV file")
        print(f"{'='*60}\n")
        raise HTTPException(status_code=400, detail="Uploaded CSV is empty")
    except Exception as e:
        if os.path.exists(file_path): os.remove(file_path)
        print(f"✗ UNEXPECTED ERROR: {str(e)}")
        print(f"{'='*60}\n")
        raise HTTPException(status_code=500, detail=f"Server error processing file: {str(e)}")

@app.delete("/analytics/upload")
def clear_user_data():
    """
    Clear uploaded data and revert to training data
    """
    global CURRENT_USER_DATA
    
    if CURRENT_USER_DATA and os.path.exists(CURRENT_USER_DATA):
        os.remove(CURRENT_USER_DATA)
    
    CURRENT_USER_DATA = None
    
    return {"message": "Reverted to training data"}

@app.get("/analytics/data-source-info")
def get_data_source_info():
    """
    Get information about the current data source
    """
    global CURRENT_USER_DATA
    
    if CURRENT_USER_DATA and os.path.exists(CURRENT_USER_DATA):
        df = pd.read_csv(CURRENT_USER_DATA)
        return {
            "source": "user_uploaded",
            "filename": Path(CURRENT_USER_DATA).name,
            "records": len(df),
            "uploaded": True
        }
    else:
        df = pd.read_csv("data/synthetic_biosafety_incidents.csv")
        return {
            "source": "training_data",
            "filename": "synthetic_biosafety_incidents.csv",
            "records": len(df),
            "uploaded": False
        }

