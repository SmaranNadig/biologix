import pandas as pd
import numpy as np
import random
from datetime import datetime, timedelta
import joblib

# Set specific random seed for reproducibility
random.seed(42)
np.random.seed(42)

def generate_advanced_dataset(num_samples=5000):
    print(f"Generating {num_samples} advanced synthetic records...")

    # --- 1. KNOWLEDGE BASE ---
    # We define realistic relationships so data makes sense
    
    pathogens = {
        'BSL-1': ['E. coli K12', 'Bacillus subtilis', 'Saccharomyces cerevisiae', 'Lactobacillus', 'Non-pathogenic viral vectors'],
        'BSL-2': ['Staphylococcus aureus', 'Salmonella typhimurium', 'Hepatitis B Virus', 'Hepatitis C Virus', 'H1N1 Influenza', 'Dengue Virus', 'Listeria monocytogenes'],
        'BSL-3': ['Mycobacterium tuberculosis', 'Bacillus anthracis (spores)', 'SARS-CoV-2 (high conc)', 'West Nile Virus', 'Yellow Fever Virus', 'Brucella'],
        'BSL-4': ['Ebola Virus', 'Marburg Virus', 'Lassa Virus', 'Crimean-Congo Hemorrhagic Fever']
    }

    equipment = [
        'Biosafety Cabinet (BSC)', 'Centrifuge', 'Autoclave', 'Incubator', 
        'Microscope', 'Pipette', 'Deep Freezer (-80C)', 'Sharps Container',
        'Vortex Mixer', 'Fume Hood', 'Lyophilizer', 'Sonicator'
    ]

    ppe_options = [
        'Double gloves', 'Single gloves', 'N95 mask', 'Surgical mask', 
        'Face shield', 'Lab coat', 'Full Tyvek suit', 'Shoe covers', 
        'No PPE', 'Torn gloves', 'Improperly worn mask'
    ]

    locations = [
        'Virology Lab', 'Bacteriology Lab', 'Serology Lab', 'Molecular Diagnostics',
        'Sample Receiving', 'Waste Disposal Area', 'Animal Facility', 'Culture Room'
    ]

    # --- 2. COMPLEX NARRATIVE TEMPLATES ---
    # These templates mix technical jargon, human error, and equipment failure
    
    templates = [
        # Mechanical/Equipment Failures
        "Technician reported unusual noise from {equipment} during processing of {pathogen}. Upon inspection, rotor seal failure was detected globally. {ppe} was worn but aerosol release is suspected.",
        "Routine maintenance was overdue for {equipment}. Device malfunctioned while handling {pathogen} samples. Staff wearing {ppe} immediately evacuated the {location}.",
        "Alarm triggered on {equipment} in {location}. Temperature fluctuation caused sample degradation of {pathogen}. Containment integrity maintained, but protocol deviation noted.",
        
        # Human Error / PPE Issues
        "Personnel suffered a sharps injury while disposing of {pathogen} cultures in the {location}. {ppe} was compromised during the incident. PEP protocol initiated.",
        "During transfer of {pathogen} in {location}, operator accidentally knocked over rack. {equipment} was contaminated. Staff was wearing {ppe}, which limited exposure risk.",
        "Compliance audit revealed staff entering {location} to handle {pathogen} without proper {ppe}. Immediate retraining ordered.",
        "Spillage of {pathogen} occurred outside the {equipment}. Tech removed contaminated {ppe} incorrectly, potentially spreading biological agent to clean zones.",

        # Procedural/Systemic
        "Power outage caused depressurization of {location} while {pathogen} was active in the {equipment}. Back-up generator failed to engage immediately.",
        "Waste bags containing {pathogen} were found in regular trash instead of biohazard bins. Traceback points to the {location}. Staff reported wearing {ppe}.",
        "Inventory mismatch found for {pathogen} vials in {equipment}. Investigation launched into potential unauthorized access or documentation error in {location}."
    ]

    # --- 3. DATA GENERATION LOOP ---
    
    data = []
    
    for _ in range(num_samples):
        # Pick a BSL level for this incident (mostly BSL-2/3 as they are common)
        bsl_level = np.random.choice(['BSL-1', 'BSL-2', 'BSL-3', 'BSL-4'], p=[0.2, 0.45, 0.3, 0.05])
        
        # Pick a pathogen appropriate for that BSL (mostly) or a mismatch (rare danger)
        if random.random() < 0.95:
            # Correct BSL-Pathogen match
            pathogen = random.choice(pathogens[bsl_level])
            compliance_flag = "Compliant"
        else:
            # Mismatch! (e.g., Ebola in BSL-2) - Critical risk
            actual_level_needed = random.choice(list(pathogens.keys()))
            pathogen = random.choice(pathogens[actual_level_needed])
            compliance_flag = "Critical Mismatch"

        equip = random.choice(equipment)
        loc = random.choice(locations)
        
        # PPE logic: Higher BSL usually means better PPE, but accidents happen
        if bsl_level in ['BSL-3', 'BSL-4']:
            ppe = np.random.choice(ppe_options, p=[0.3, 0.05, 0.2, 0.05, 0.1, 0.1, 0.15, 0.05, 0.0, 0.0, 0.0])
        else:
            ppe = np.random.choice(ppe_options, p=[0.1, 0.3, 0.05, 0.1, 0.05, 0.3, 0.0, 0.05, 0.02, 0.02, 0.01])

        # Generate Text
        template = random.choice(templates)
        text = template.format(
            equipment=equip, 
            pathogen=pathogen, 
            ppe=ppe, 
            location=loc
        )
        
        # Add basic "Noise" (optional: typos, varied casing)
        if random.random() < 0.1:
            text = text.lower() # erratic casing

        # Determine Root Cause & Severity based on the scenario
        # (Simplified logic for labeling)
        if "sharps" in text.lower() or "spill" in text.lower() or "exposure" in text.lower():
            severity = "High"
            cause = "Human Error"
        elif "malfunction" in text.lower() or "outage" in text.lower() or "failure" in text.lower():
            severity = "Medium"
            cause = "Equipment Failure"
        elif "audit" in text.lower() or "inventory" in text.lower() or "waste" in text.lower():
            severity = "Low"
            cause = "Procedural Violation"
        else:
            severity = "Medium"
            cause = "Other"

        # Escalate severity for high BSL or mismatches
        if bsl_level == 'BSL-4' or compliance_flag == "Critical Mismatch":
            severity = "Critical"

        record = {
            "Incident_ID": f"INC-{random.randint(10000,99999)}",
            "Date": (datetime.now() - timedelta(days=random.randint(0, 365))).strftime("%Y-%m-%d"),
            "Incident_Text": text,
            "Severity": severity,
            "Root_Cause": cause,
            "BSL_Level": bsl_level,
            "Involved_Pathogen": pathogen,
            "Involved_Equipment": equip,
            "Reported_PPE": ppe,
            "Location": loc
        }
        data.append(record)

    df = pd.DataFrame(data)
    
    # Save
    output_path = "data/advanced_synthetic_incidents.csv"
    df.to_csv(output_path, index=False)
    print(f"✓ Dataset saved to {output_path}")
    print(f"  - Shape: {df.shape}")
    print(f"  - Severity Dist: {df['Severity'].value_counts().to_dict()}")
    return df

if __name__ == "__main__":
    generate_advanced_dataset()
