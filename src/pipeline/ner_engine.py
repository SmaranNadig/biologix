import spacy
from spacy.lang.en import English
from spacy.pipeline import EntityRuler
import json

class BiosafetyNER:
    def __init__(self):
        # Initialize empty English model
        self.nlp = English()
        
        # Add the entity ruler
        self.ruler = self.nlp.add_pipe("entity_ruler")
        
        # Define patterns for our specific domain
        patterns = [
            # BS Levels
            {"label": "BSL_LEVEL", "pattern": [{"LOWER": "bsl"}, {"LOWER": "-", "OP": "?"}, {"LOWER": "1"}]},
            {"label": "BSL_LEVEL", "pattern": [{"LOWER": "bsl"}, {"LOWER": "-", "OP": "?"}, {"LOWER": "2"}]},
            {"label": "BSL_LEVEL", "pattern": [{"LOWER": "bsl"}, {"LOWER": "-", "OP": "?"}, {"LOWER": "3"}]},
            {"label": "BSL_LEVEL", "pattern": [{"LOWER": "bsl"}, {"LOWER": "-", "OP": "?"}, {"LOWER": "4"}]},
            
            # PPE
            {"label": "PPE", "pattern": [{"LOWER": "double"}, {"LOWER": "gloves"}]},
            {"label": "PPE", "pattern": [{"LOWER": "single"}, {"LOWER": "gloves"}]},
            {"label": "PPE", "pattern": [{"LOWER": "n95"}, {"LOWER": "mask"}]},
            {"label": "PPE", "pattern": [{"LOWER": "surgical"}, {"LOWER": "mask"}]},
            {"label": "PPE", "pattern": [{"LOWER": "face"}, {"LOWER": "shield"}]},
            {"label": "PPE", "pattern": [{"LOWER": "lab"}, {"LOWER": "coat"}]},
            {"label": "PPE", "pattern": [{"LOWER": "shoe"}, {"LOWER": "covers"}]},
            {"label": "PPE", "pattern": [{"LOWER": "tyvek"}, {"LOWER": "suit"}]},

            # Equipment
            {"label": "EQUIPMENT", "pattern": [{"LOWER": "biosafety"}, {"LOWER": "cabinet"}]},
            {"label": "EQUIPMENT", "pattern": [{"LOWER": "centrifuge"}]},
            {"label": "EQUIPMENT", "pattern": [{"LOWER": "autoclave"}]},
            {"label": "EQUIPMENT", "pattern": [{"LOWER": "incubator"}]},
            {"label": "EQUIPMENT", "pattern": [{"LOWER": "microscope"}]},
            {"label": "EQUIPMENT", "pattern": [{"LOWER": "pipette"}]},
            {"label": "EQUIPMENT", "pattern": [{"LOWER": "fume"}, {"LOWER": "hood"}]},
            {"label": "EQUIPMENT", "pattern": [{"LOWER": "deep"}, {"LOWER": "freezer"}]},
            {"label": "EQUIPMENT", "pattern": [{"LOWER": "sharps"}, {"LOWER": "container"}]},
            
            # Pathogens (Sample List)
            {"label": "PATHOGEN", "pattern": [{"LOWER": "e."}, {"LOWER": "coli"}]},
            {"label": "PATHOGEN", "pattern": [{"LOWER": "bacillus"}, {"LOWER": "anthracis"}]},
            {"label": "PATHOGEN", "pattern": [{"LOWER": "sars"}, {"LOWER": "-"}, {"LOWER": "cov"}, {"LOWER": "-", "OP": "?"}, {"LOWER": "2"}]},
            {"label": "PATHOGEN", "pattern": [{"LOWER": "hepatitis"}, {"LOWER": "b"}]},
            {"label": "PATHOGEN", "pattern": [{"LOWER": "hepatitis"}, {"LOWER": "c"}]},
            {"label": "PATHOGEN", "pattern": [{"LOWER": "dengue"}, {"LOWER": "virus"}]},
            {"label": "PATHOGEN", "pattern": [{"LOWER": "h1n1"}]},
            {"label": "PATHOGEN", "pattern": [{"LOWER": "ebola"}]},
            {"label": "PATHOGEN", "pattern": [{"LOWER": "tuberculosis"}]},
            {"label": "PATHOGEN", "pattern": [{"LOWER": "mycobacterium"}]},
        ]
        
        self.ruler.add_patterns(patterns)
        print("Biosafety NER initialized with rule-based patterns.")

    def extract_entities(self, text):
        doc = self.nlp(text)
        entities = {}
        
        for ent in doc.ents:
            if ent.label_ not in entities:
                entities[ent.label_] = []
            if ent.text not in entities[ent.label_]:
                entities[ent.label_].append(ent.text)
                
        return entities

if __name__ == "__main__":
    # Test
    ner = BiosafetyNER()
    text = "Tech exposed to E. coli while using Centrifuge in BSL-2 lab without N95 mask."
    print(ner.extract_entities(text))
