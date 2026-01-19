import pandas as pd
import os

class DiseaseGrounding:
    def __init__(self, hdx_path, dons_path):
        self.hdx_path = hdx_path
        self.dons_path = dons_path
        self.disease_registry = None
        self.real_world_events = None
        self._load_data()

    def _load_data(self):
        try:
            # Handle HDX data (can be .xlsx or .csv)
            hdx_actual = self.hdx_path
            if not os.path.exists(hdx_actual):
                # Try .csv if .xlsx was requested but not found
                if hdx_actual.endswith('.xlsx'):
                    hdx_csv = hdx_actual.replace('.xlsx', '.csv')
                    if os.path.exists(hdx_csv):
                        hdx_actual = hdx_csv
            
            if os.path.exists(hdx_actual):
                if hdx_actual.endswith('.xlsx'):
                    self.disease_registry = pd.read_excel(hdx_actual)
                else:
                    self.disease_registry = pd.read_csv(hdx_actual)
                print(f"✓ Loaded grounding registry from {hdx_actual}")
            
            # Handle WHO DONs
            if os.path.exists(self.dons_path):
                self.real_world_events = pd.read_csv(self.dons_path)
                print(f"✓ Loaded grounding events from {self.dons_path}")
        except Exception as e:
            print(f"Error loading grounding data: {e}")

    def get_pathogen_context(self, pathogen_name):
        """Get authoritative context for a pathogen from HDX dataset"""
        if self.disease_registry is None:
            return None
        
        # Simple fuzzy match for pathogen in 'Disease' column
        match = self.disease_registry[self.disease_registry['Disease'].str.contains(pathogen_name, case=False, na=False)]
        if not match.empty:
            info = match.iloc[0]
            return {
                "official_name": info['Disease'],
                "icd10": info['icd10c'],
                "definition": info['Definition'],
                "is_who_monitored": True
            }
        return None

    def get_real_world_benchmarks(self, virus_name):
        """Get real-world outbreak examples from LLM-Annotated WHO DONs"""
        if self.real_world_events is None:
            return []
        
        # Match virus in 'virus_extracted' column
        matches = self.real_world_events[self.real_world_events['virus_extracted'].str.contains(virus_name, case=False, na=False)]
        if not matches.empty:
            return matches.head(3).to_dict(orient='records')
        return []

    def get_stats(self):
        """Provide stats for the dashboard"""
        return {
            "hdx_records": len(self.disease_registry) if self.disease_registry is not None else 0,
            "who_don_events": len(self.real_world_events) if self.real_world_events is not None else 0
        }
