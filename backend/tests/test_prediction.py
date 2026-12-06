import pytest

from io import BytesIO
from PIL import Image
from fastapi.testclient import TestClient

from app.main import app, get_prediction_service
from app.models.base_model import BaseModel
from app.schemas.prediction import PredictionResponse
from app.services.prediction_service import PredictionService


client = TestClient(app)


# ==========================
# Mock Models
# ==========================

class MockModel(BaseModel):

    def predict(self, image: Image.Image) -> PredictionResponse:
        return PredictionResponse(
            grade=2,
            confidence=0.95
        )


class FailingModel(BaseModel):

    def predict(self, image: Image.Image) -> PredictionResponse:
        raise RuntimeError("Model inference failed")


class InvalidModel(BaseModel):

    def predict(self, image: Image.Image) -> PredictionResponse:
        return PredictionResponse(
            grade=8,
            confidence=1.5
        )


# ==========================
# Fixtures
# ==========================

@pytest.fixture
def mock_prediction_service():

    app.dependency_overrides[get_prediction_service] = (
        lambda: PredictionService(MockModel())
    )

    yield

    app.dependency_overrides.pop(get_prediction_service, None)


# ==========================
# Helper Function
# ==========================

def upload_test_image():

    image = Image.new("RGB", (224, 224))

    buffer = BytesIO()
    image.save(buffer, format="JPEG")
    buffer.seek(0)

    return client.post(
        "/predict",
        files={
            "image": ("retina.jpg", buffer, "image/jpeg")
        }
    )


# ==========================
# Tests
# ==========================

def test_prediction_service():

    service = PredictionService(MockModel())

    image = Image.new("RGB", (224, 224))

    result = service.predict(image)

    assert result.grade == 2
    assert result.confidence == 0.95


def test_prediction_endpoint(mock_prediction_service):

    response = upload_test_image()

    assert response.status_code == 200

    assert response.json() == {
        "grade": 2,
        "confidence": 0.95
    }


def test_model_unavailable():

    app.dependency_overrides[get_prediction_service] = (
        lambda: PredictionService()
    )

    try:
        response = upload_test_image()

        assert response.status_code == 503
        assert response.json()["detail"] == "AI model is not available"

    finally:
        app.dependency_overrides.pop(get_prediction_service, None)


def test_inference_failure():

    app.dependency_overrides[get_prediction_service] = (
        lambda: PredictionService(FailingModel())
    )

    try:
        response = upload_test_image()

        assert response.status_code == 500
        assert response.json()["detail"] == "AI prediction failed"

    finally:
        app.dependency_overrides.pop(get_prediction_service, None)


def test_invalid_prediction():

    app.dependency_overrides[get_prediction_service] = (
        lambda: PredictionService(InvalidModel())
    )

    try:
        response = upload_test_image()

        assert response.status_code == 500
        assert response.json()["detail"] == "AI prediction failed"

    finally:
        app.dependency_overrides.pop(get_prediction_service, None)