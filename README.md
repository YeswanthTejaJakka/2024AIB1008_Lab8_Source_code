# Student Performance Predictor (AI-212-Lab-5)

This project is a full-stack AI application designed to predict a student's exam percentage based on their daily study hours. It uses a machine learning pipeline with a web interface and a backend service that communicates with a Python-based ML model.

---

## Project Overview

- **Prediction Task:** Predicts the final percentage score of a student using a Linear Regression model.
- **Input:** Number of study hours per day (numeric value between 0 and 24).
- **Output:**
  - **Predicted Percentage:** Value between 0% and 100%
  - **Letter Grade:** Absolute grade based on the predicted percentage (A, A-, B, etc.)

---

## Setup Instructions

### 1. Prerequisites

Make sure the following are installed on your system:

- Node.js (v16 or higher)
- Python 3.x

Install required Python libraries:
```bash
pip install scikit-learn joblib numpy
```

---

### 2. Model Training

Before running the application, generate the trained model file.

1. Navigate to the `models/` folder.
2. Run the training script:
```bash
python train_model.py
```

This will create the file:
```
student_model.pkl
```

---

### 3. Backend Setup

1. Navigate to the `backend/` folder.
2. Install dependencies:
```bash
npm install
```
3. Start the server:
```bash
node server.js
```

The backend will run at:
```
http://localhost:5000
```

---

### 4. Frontend Setup

1. Navigate to the `frontend/` folder.
2. Install dependencies:
```bash
npm install
```
3. Start the application:
```bash
npm start
```

The frontend will open at:
```
http://localhost:3000
```

---

## How to Use

1. Open the website in your browser.
2. Enter the number of hours you study per day.
3. Click the **Predict Grade** button.
4. The request is sent to the backend, which runs the Python ML script.
5. View your predicted percentage and assigned letter grade.

---

## API Usage (Postman / REST Client)

### Endpoint
```
POST http://localhost:5000/predict
```

### Payload
```json
{
  "hours": 8
}
```

### Response
```json
{
  "success": true,
  "prediction": 88.5
}
```

---

## Notes

- Ensure the trained model file exists before starting the backend.
- Input values outside the valid range may lead to inaccurate predictions.

---

## Author

AI-212 Lab Assignment
