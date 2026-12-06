
from pathlib import Path

import keras

BASE_DIR = Path(__file__).resolve().parents[1]

MODEL_PATH = (
    BASE_DIR
    / "models"
    / "efficientnetb0_finetuned_patched.keras"
)

print("Loading model...")

model = keras.saving.load_model(
    MODEL_PATH,
    compile=False,
    safe_mode=True
)

print("Model loaded successfully!")

print("\n=== Model information ===")
print("Model name:", model.name)
print("Input shape:", model.input_shape)
print("Output shape:", model.output_shape)
print("Parameters:", model.count_params())

print("\n=== Model architecture ===")
model.summary()
