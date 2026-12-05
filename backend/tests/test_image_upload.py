from fastapi.testclient import TestClient
from app.main import app
from PIL import Image
from io import BytesIO

client = TestClient(app)


def test_valid_image():

    image = Image.new("RGB", (224, 224))

    buffer = BytesIO()
    image.save(buffer, format="JPEG")
    buffer.seek(0)

    response = client.post(
        "/predict",
        files={
            "image": ("retina.jpg", buffer, "image/jpeg")
        }
    )

    assert response.status_code == 200
    assert response.json()["width"] == 224
    assert response.json()["height"] == 224
    assert response.json()["mode"] == "RGB"


def test_fake_image():

    fake_image = b"This is not a real image"

    response = client.post(
        "/predict",
        files={
            "image": ("fake.jpg", fake_image, "image/jpeg")
        }
    )

    assert response.status_code == 400
    assert response.json()["detail"] == "Invalid or corrupted image"


def test_empty_image():

    response = client.post(
        "/predict",
        files={
            "image": ("empty.jpg", b"", "image/jpeg")
        }
    )

    assert response.status_code == 400
    assert response.json()["detail"] == "The image is empty"


def test_oversized_image():

    oversized_file = b"A" * (10 * 1024 * 1024 + 1)

    response = client.post(
        "/predict",
        files={
            "image": ("large.jpg", oversized_file, "image/jpeg")
        }
    )

    assert response.status_code == 413
    assert response.json()["detail"] == "Image exceeds the 10 MB limit"



def test_unsupported_format():

    image = Image.new("RGB", (224, 224))

    buffer = BytesIO()
    image.save(buffer, format="GIF")
    buffer.seek(0)

    response = client.post(
        "/predict",
        files={
            "image": ("retina.gif", buffer, "image/gif")
        }
    )

    assert response.status_code == 415
    assert response.json()["detail"] == "Unsupported image format"



def test_missing_image():

    response = client.post("/predict")

    assert response.status_code == 422


def test_valid_png():

    image = Image.new("RGB", (224, 224))

    buffer = BytesIO()
    image.save(buffer, format="PNG")
    buffer.seek(0)

    response = client.post(
        "/predict",
        files={
            "image": ("retina.png", buffer, "image/png")
        }
    )

    assert response.status_code == 200
    assert response.json()["mode"] == "RGB"



def test_corrupted_image():

    image = Image.new("RGB", (224, 224))

    buffer = BytesIO()
    image.save(buffer, format="JPEG")

    corrupted_image = buffer.getvalue()[:100]

    response = client.post(
        "/predict",
        files={
            "image": ("corrupted.jpg", corrupted_image, "image/jpeg")
        }
    )

    assert response.status_code == 400
    assert response.json()["detail"] == "Invalid or corrupted image"




def test_excessive_dimensions():

    image = Image.new("RGB", (5000, 5000))

    buffer = BytesIO()
    image.save(buffer, format="PNG")
    buffer.seek(0)

    response = client.post(
        "/predict",
        files={
            "image": ("large.png", buffer, "image/png")
        }
    )

    assert response.status_code == 413
    assert response.json()["detail"] == "Image dimensions are too large"





