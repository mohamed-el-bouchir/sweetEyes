import logging

from PIL import Image
from fastapi import HTTPException
from app.models.base_model import BaseModel
from app.schemas.prediction import PredictionResponse

logger = logging.getLogger(__name__)


class PredictionService:

    def __init__(self, model: BaseModel | None = None):
        self.model = model

    def predict(self, image: Image.Image) -> PredictionResponse:

        if self.model is None:
            raise HTTPException(
                status_code=503,
                detail="AI model is not available"
            )

        try:
            result = self.model.predict(image)

            return PredictionResponse.model_validate(result)

        except Exception:
            logger.exception("AI prediction failed")

            raise HTTPException(
                status_code=500,
                detail="AI prediction failed"
            )