import pandas as pd
import joblib
import os
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.ensemble import RandomForestClassifier
from sklearn.pipeline import Pipeline
from sklearn.metrics import classification_report
from preprocessing import preprocess_data, prepare_ner_data

def train_classifiers():
    print("Loading datasets...")
    dataframes = []
    
    # Load Basic Dataset
    basic_path = "data/synthetic_biosafety_incidents.csv"
    if os.path.exists(basic_path):
        print(f"✓ Loading Basic dataset: {basic_path}")
        df_basic = pd.read_csv(basic_path)
        # Ensure column consistency
        if 'Severity_Level' in df_basic.columns:
            df_basic = df_basic.rename(columns={'Severity_Level': 'Severity'})
        dataframes.append(df_basic)
    
    # Load Advanced Dataset
    advanced_path = "data/advanced_synthetic_incidents.csv"
    if os.path.exists(advanced_path):
        print(f"✓ Loading Advanced dataset: {advanced_path}")
        df_advanced = pd.read_csv(advanced_path)
        dataframes.append(df_advanced)
    
    if not dataframes:
        raise FileNotFoundError("No training datasets found in data/ directory!")
        
    df = pd.concat(dataframes, ignore_index=True)
    print(f"✓ Combined dataset size: {len(df)} records")
    
    print("Preprocessing...")
    df = preprocess_data(df)
    
    # Split data
    X = df['cleaned_text']
    y_severity = df['Severity']  # Changed from Severity_Level to Severity
    y_root_cause = df['Root_Cause']
    
    X_train, X_test, y_sev_train, y_sev_test, y_rc_train, y_rc_test = train_test_split(
        X, y_severity, y_root_cause, test_size=0.2, random_state=42
    )
    
    # Severity Pipeline
    print("Training Severity Classifier...")
    severity_pipeline = Pipeline([
        ('tfidf', TfidfVectorizer(max_features=5000)),
        ('clf', RandomForestClassifier(n_estimators=100, random_state=42))
    ])
    severity_pipeline.fit(X_train, y_sev_train)
    print("Severity Classifier Performance:")
    print(classification_report(y_sev_test, severity_pipeline.predict(X_test)))
    
    # Root Cause Pipeline
    print("Training Root Cause Classifier...")
    rc_pipeline = Pipeline([
        ('tfidf', TfidfVectorizer(max_features=5000)),
        ('clf', RandomForestClassifier(n_estimators=100, random_state=42))
    ])
    rc_pipeline.fit(X_train, y_rc_train)
    print("Root Cause Classifier Performance:")
    print(classification_report(y_rc_test, rc_pipeline.predict(X_test)))
    
    # Save models
    if not os.path.exists("models"):
        os.makedirs("models")
        
    joblib.dump(severity_pipeline, "models/severity_model.pkl")
    joblib.dump(rc_pipeline, "models/root_cause_model.pkl")
    print("Models saved to models/")

if __name__ == "__main__":
    train_classifiers()
