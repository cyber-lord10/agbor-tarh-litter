from pydantic import BaseModel

# Define the request body schema (input features for the model)
class LitterRiskRequest(BaseModel):
    temperature: float
    humidity: float
    rainfall: float
    wind_speed: float
    latitude: float
    longitude: float
    month: int
    day: int

# Define the response schema (predicted class)
class LitterRiskResponse(BaseModel):
    risk_level: str
