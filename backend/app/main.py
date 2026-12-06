from fastapi import FastAPI, UploadFile, File, Depends
from fastapi.middleware.cors import CORSMiddleware
from starlette.concurrency import run_in_threadpool

from app.services.image_service import validate_image
from app.services.prediction_service import PredictionService
from app.schemas.prediction import PredictionResponse

app = FastAPI(
    title="SweetEyes API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_methods=["GET", "POST"],
    allow_headers=["*"]
)

prediction_service = PredictionService()


def get_prediction_service() -> PredictionService:
    return prediction_service


@app.get("/")
def root():
    return {"message": "SweetEyes API is running"}


@app.post("/predict", response_model=PredictionResponse)
async def predict(
    image: UploadFile = File(...),
    service: PredictionService = Depends(get_prediction_service)
):
    validated_image = await validate_image(image)

    return await run_in_threadpool(
        service.predict,
        validated_image
    )