# 📉 Customer Churn Predictor

> Predict whether a telecom customer will churn — built with TensorFlow, FastAPI, and React.

![Python](https://img.shields.io/badge/Python-3.10+-blue?logo=python)
![TensorFlow](https://img.shields.io/badge/TensorFlow-2.x-orange?logo=tensorflow)
![FastAPI](https://img.shields.io/badge/FastAPI-backend-009688?logo=fastapi)
![React](https://img.shields.io/badge/React-frontend-61DAFB?logo=react)

---

## ✨ What it does

Fill in a customer profile → instantly get a **churn prediction**, **risk level**, and **probability scores** — powered by a neural network trained on 7000+ real telecom customers.

**3 risk levels:** 🔴 High · 🟡 Medium · 🟢 Low

---

## 🧠 Model Architecture

```
Input(30) → Dense(64, ReLU) → Dropout(0.3) → Dense(32, ReLU) → Dropout(0.3) → Dense(1, Sigmoid)
```

| Detail | Value |
|---|---|
| Framework | TensorFlow / Keras |
| Dataset | Telco Customer Churn (Kaggle, 7032 samples) |
| Features | 30 (after one-hot encoding) |
| Optimizer | Adam |
| Loss | Binary Crossentropy |
| Churned Recall | ~81% |
| Test Accuracy | ~74% |

---

## ⚠️ Handling Class Imbalance

The dataset is imbalanced — 73% stay, 27% churn. Handled via `class_weight`:

```python
class_weight = { 0: 0.68, 1: 1.88 }  # churners weighted ~2.76x higher
```

This pushes recall on churners to **81%** — catching the customers that matter most.

---

## 🚀 Getting Started

### Backend
```bash
cd backend
venv\Scripts\activate       # Windows
uvicorn main:app --reload
# → http://127.0.0.1:8000/docs
```

### Frontend
```bash
cd frontend
npm install
npm run dev
# → http://localhost:5173
```

---

## 📡 API

```http
POST /predict
```
```json
// Request
{
  "gender": "Male", "SeniorCitizen": 0, "tenure": 1,
  "Contract": "Month-to-month", "InternetService": "Fiber optic",
  "MonthlyCharges": 85.0, "TotalCharges": 85.0, ...
}

// Response
{
  "prediction": "Churn",
  "churn_probability": 82.45,
  "stay_probability": 17.55,
  "risk_level": "High"
}
```

---

## 💡 Key Learnings

- Handling **class imbalance** with `class_weight` in Keras
- **One-hot encoding** categorical features with `pd.get_dummies`
- Saving `feature_columns.json` to ensure consistent column order at inference
- Using **Dropout** for regularization on larger datasets
- Why **recall matters more than accuracy** for imbalanced problems

---

## 🗂️ Stack

`TensorFlow` · `FastAPI` · `React` · `Vite` · `Tailwind CSS` · `Pandas` · `Scikit-learn`