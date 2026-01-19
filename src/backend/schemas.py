from pydantic import BaseModel

class IncidentRequest(BaseModel):
    text: str

class IncidentResponse(BaseModel):
    severity: str
    root_cause: str
    entities: dict = {}
