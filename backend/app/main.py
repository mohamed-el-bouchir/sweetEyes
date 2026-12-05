from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from app.services.image_service import validate_image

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


@app.get("/")
def root():
    return {"message": "SweetEyes API is running"}


@app.post("/predict")
async def predict(image: UploadFile = File(...)):

    validated_image = await validate_image(image)

    return {
        "message": "Image successfully validated",
        "width": validated_image.width,
        "height": validated_image.height,
        "mode": validated_image.mode
    }