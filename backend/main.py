from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import numpy as np
import tensorflow as tf
import pickle
import json
import pandas as pd

# --- App setup ---
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Load model, scaler & feature columns ---
model = tf.keras.models.load_model("churn_model.keras")

with open("scaler.pkl", "rb") as f:
    scaler = pickle.load(f)

with open("feature_columns.json", "r") as f:
    feature_columns = json.load(f)

# --- Input schema ---
class CustomerInput(BaseModel):
    gender: str
    SeniorCitizen: int
    Partner: str
    Dependents: str
    tenure: int
    PhoneService: str
    MultipleLines: str
    InternetService: str
    OnlineSecurity: str
    OnlineBackup: str
    DeviceProtection: str
    TechSupport: str
    StreamingTV: str
    StreamingMovies: str
    Contract: str
    PaperlessBilling: str
    PaymentMethod: str
    MonthlyCharges: float
    TotalCharges: float

# --- Routes ---
@app.get("/")
def root():
    return {"message": "Churn Prediction API is running!"}

@app.post("/predict")
def predict(data: CustomerInput):
    # 1. Convert input to dataframe
    input_dict = data.model_dump()
    input_df = pd.DataFrame([input_dict])

    # 2. One-hot encode exactly like training
    input_encoded = pd.get_dummies(input_df)

    # 3. Align columns with training data — fill missing with 0
    input_encoded = input_encoded.reindex(columns=feature_columns, fill_value=0)

    # 4. Scale
    input_scaled = scaler.transform(input_encoded)

    # 5. Predict
    probability = float(model.predict(input_scaled)[0][0])
    prediction = 1 if probability > 0.5 else 0

    return {
        "prediction": "Churn" if prediction == 1 else "Stay",
        "churn_probability": round(probability * 100, 2),
        "stay_probability": round((1 - probability) * 100, 2),
        "risk_level": "High" if probability > 0.7 else "Medium" if probability > 0.4 else "Low"
    }