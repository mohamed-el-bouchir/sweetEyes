from pydantic import BaseModel, Field


class PredictionResponse(BaseModel):

    grade: int = Field(ge=0, le=4)
    confidence: float = Field(ge=0.0, le=1.0)