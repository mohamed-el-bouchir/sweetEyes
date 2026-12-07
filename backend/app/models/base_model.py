from abc import ABC, abstractmethod
from PIL import Image
from app.schemas.prediction import PredictionResponse


class BaseModel(ABC):

    @abstractmethod
    def predict(self, image: Image.Image) -> PredictionResponse:
        pass