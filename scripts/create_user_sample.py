import pandas as pd
import numpy as np
import random
from datetime import datetime, timedelta

def generate_sample_data(num_samples=50):
    print(f"Generating {num_samples} sample records for user upload...")

    pathogens = {
        'BSL-1': ['E. coli K12', 'Bacillus subtilis', 'Saccharomyces cerevisiae'],
        'BSL-2': ['Staphylococcus aureus', 'Salmonella typhimurium', 'Hepatitis B Virus', 'Dengue Virus'],
        'BSL-3': ['Mycobacterium tuberculosis', 'SARS-CoV-2', 'West Nile Virus'],
        'BSL-4': ['Ebola Virus', 'Marburg Virus']
    }

    equipment = ['Biosafety Cabinet', 'Centrifuge', 'Autoclave', 'Incubator', 'Microscope']
    locations = ['Virology Lab', 'Bacteriology Lab', 'Serology Lab', 'Waste Disposal', 'Culture Room']
    ppe_options = ['Compliant', 'Non-Compliant - No Gloves', 'Non-Compliant - Mask Incorrect', 'Partial Compliance']

    
    templates = [
        "Spill of {pathogen} occurred in {location} due to {equipment} failure.",
        "Technician in {location} reported potential exposure to {pathogen} while using {equipment}.",
        "Routine check in {location} found {equipment} malfunction during {pathogen} processing.",
        "{pathogen} containment breach suspected in {location} near {equipment}.",
        "Improper disposal of {pathogen} waste from {location}."
    ]

    data = []
    
    for i in range(num_samples):
        bsl = random.choice(['BSL-1', 'BSL-2', 'BSL-3', 'BSL-4'])
        pathogen = random.choice(pathogens[bsl])
        equip = random.choice(equipment)
        loc = random.choice(locations)
        
        template = random.choice(templates)
        text = template.format(pathogen=pathogen, location=loc, equipment=equip)
        
        # Determine likely severity
        if bsl == 'BSL-4': severity = 'Critical'
        elif bsl == 'BSL-3': severity = 'High'
        elif bsl == 'BSL-2': severity = 'Medium'
        else: severity = 'Low'

        data.append({
            "Incident_ID": f"SAMP-{1000+i}",
            "Date": (datetime.now() - timedelta(days=random.randint(0, 60))).strftime("%Y-%m-%d"),
            "Incident_Text": text,
            "Severity": severity,
            "BSL_Level": bsl,
            "Bio_Agent": pathogen,
            "Location": loc,
            "Equipment": equip,
            "Root_Cause": random.choice(["Human Error", "Equipment Failure", "Procedural Error"]),
            "PPE_Compliance": random.choice(ppe_options)
        })

    df = pd.DataFrame(data)
    output_path = "data/sample_data.csv"
    df.to_csv(output_path, index=False)
    print(f"File created: {output_path}")

if __name__ == "__main__":
    generate_sample_data()
