import pandas as pd
import re
import string
import spacy
from sklearn.model_selection import train_test_split

# Load spacy model (we might need to download it first: python -m spacy download en_core_web_sm)
# try:
#     nlp = spacy.load("en_core_web_sm")
# except OSError:
#     print("Downloading spacy model...")
#     from spacy.cli import download
#     download("en_core_web_sm")
#     nlp = spacy.load("en_core_web_sm")
nlp = None

def clean_text(text):
    """
    Basic text cleaning: lowercase, remove special chars (keep relevant punctuation if needed),
    remove extra whitespace.
    """
    if not isinstance(text, str):
        return ""
    
    text = text.lower()
    # Remove some special characters but keep basic punctuation for sentence structure if needed
    # For classification, we might want to remove everything except alphanumeric
    text = re.sub(r'[^a-z0-9\s\.\-]', '', text)
    text = re.sub(r'\s+', ' ', text).strip()
    return text

def preprocess_data(df):
    """
    Apply cleaning and prepare features.
    """
    df['cleaned_text'] = df['Incident_Text'].apply(clean_text)
    return df

def prepare_ner_data(df):
    """
    Heuristic to generate NER training data (Spans) from the structured columns.
    This is a weak supervision approach.
    """
    training_data = []
    
    for _, row in df.iterrows():
        text = row['Incident_Text']
        entities = []
        
        # Helper to find entity in text
        def find_entity(entity_text, label):
            if pd.isna(entity_text) or entity_text == "None" or entity_text == "Unknown":
                return
            
            # Simple substring match
            start = text.find(entity_text)
            if start != -1:
                end = start + len(entity_text)
                entities.append((start, end, label))
        
        find_entity(row['Bio_Agent'], "BIO_AGENT")
        find_entity(row['Equipment_Involved'], "EQUIPMENT")
        find_entity(row['Incident_Type'], "INCIDENT_TYPE")
        # find_entity(row['BSL_Level'], "BSL") # Often not explicitly in text in the same way
        
        # Handle overlaps (simple approach: keep first or longest? Spacy requires no overlaps)
        # We'll skip overlap handling for this simple generator and let Spacy/Transformer handle or filter
        
        if entities:
            training_data.append((text, {"entities": entities}))
            
    return training_data
