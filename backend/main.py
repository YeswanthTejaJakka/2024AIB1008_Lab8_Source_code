from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pickle
import numpy as np

#  Initializing FastAPI 
app = FastAPI()

# Enabling CORS so React can connect 
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Defining the exact JSON structure
class PredictionInput(BaseModel):
    hours: float


@app.on_event("startup")
async def load_model():
    try:
        with open("student_model.pkl", "rb") as f:
            app.state.model = pickle.load(f)

        print("✅ GLOBAL MODEL LOADED SUCCESSFULLY")

    except Exception as e:
        print(f"❌ FATAL ERROR: {e}")

@app.post("/predict") # Expose REST endpoint 
async def predict(data: PredictionInput):
    try:
        # Pull the model from the app state
        model = app.state.model
        
        # Format input for scikit-learn
        input_data = np.array([[data.hours]])
        prediction = model.predict(input_data)
        
        # Return JSON result
        return {"success": True, "prediction": float(prediction[0])}
    except AttributeError:
        raise HTTPException(status_code=500, detail="Model not loaded on server start.")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))