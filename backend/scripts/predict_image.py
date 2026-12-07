
from pathlib import Path
import sys
import time

import keras
import numpy as np
from PIL import Image
from keras.applications.efficientnet import preprocess_input


BASE_DIR = Path(__file__).resolve().parents[1]

MODEL_PATH = (
    BASE_DIR
    / "models"
    / "efficientnetb0_finetuned_patched.keras"
)

CLASS_NAMES = [
    "No DR",
    "Mild NPDR",
    "Moderate NPDR",
    "Severe NPDR",
    "Proliferative DR"
]


def load_model():
    return keras.saving.load_model(
        MODEL_PATH,
        compile=False,
        safe_mode=True
    )


def preprocess_image(image_source):
    if isinstance(image_source, Image.Image):
        image = image_source.convert("RGB")
    else:
        with Image.open(image_source) as img:
            image = img.convert("RGB")

    image = image.resize(
        (224, 224),
        Image.Resampling.BILINEAR
    )

    image_array = np.array(
        image,
        dtype=np.float32
    )

    image_array = preprocess_input(image_array)

    image_array = np.expand_dims(
        image_array,
        axis=0
    )

    return image_array


def predict(model, image_path):

    image_array = preprocess_image(image_path)

    start_time = time.perf_counter()

    predictions = model.predict(
        image_array,
        verbose=0
    )

    inference_time = time.perf_counter() - start_time

    if predictions.shape != (1, 5):
        raise ValueError("Unexpected model output shape")

    scores = predictions[0]

    if (
        not np.all(np.isfinite(scores))
        or np.any(scores < 0)
        or np.any(scores > 1)
        or not np.isclose(scores.sum(), 1.0)
    ):
        raise ValueError("Invalid classification scores")

    predicted_class = int(np.argmax(scores))

    return {
        "predicted_grade": predicted_class,
        "predicted_label": CLASS_NAMES[predicted_class],
        "scores": scores.tolist(),
        "inference_time": inference_time
    }


def main():

    if len(sys.argv) != 2:
        print("Usage: python scripts/predict_image.py <image>")
        sys.exit(1)

    image_path = Path(sys.argv[1])

    if not image_path.is_file():
        print("Error: image not found")
        sys.exit(1)

    print("Loading model...")

    model = load_model()

    print("Analyzing image:", image_path.name)

    result = predict(model, image_path)

    print("\n=== Prediction scores ===")

    for name, score in zip(
        CLASS_NAMES,
        result["scores"]
    ):
        print(f"{name:20s}: {score * 100:.2f}%")

    print("\n=== Result ===")

    print("Predicted grade:", result["predicted_grade"])
    print("Predicted label:", result["predicted_label"])

    print(
        f"Inference time: "
        f"{result['inference_time']:.3f} seconds"
    )

    print("\nEducational use only. Not a medical diagnosis.")


if __name__ == "__main__":
    main()
