# backend/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from model.predictor import predict_risk
from schemas import LitterRiskRequest, LitterRiskResponse


app = FastAPI()

# Enable CORS so frontend can communicate
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/predict", response_model=LitterRiskResponse)
def predict(data: LitterRiskRequest):
    risk = predict_risk(data.features)
    return {"risk_level": risk}


