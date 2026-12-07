# sweetEyes — AI Model Technical Documentation

## 1. Overview

The sweetEyes AI engine uses a pretrained deep learning model to classify diabetic retinopathy severity from retinal fundus photographs.

The model is used without additional training as part of an academic software development project.

## 2. Model Information

| Property | Value |
|---|---|
| Model | Retinal Triage EfficientNet-B0 |
| Architecture | EfficientNet-B0 |
| Framework | TensorFlow / Keras |
| Task | Multiclass image classification |
| Training dataset | APTOS 2019 |
| Number of classes | 5 |
| Model file | efficientnetb0_finetuned_patched.keras |
| License | CC BY-NC 4.0 |
| Execution | CPU |
| Additional training | None |

### Sources

- Model: https://huggingface.co/manudaza/retinal-triage-efficientnetb0
- Original project: https://github.com/madatascienceml/project-ds-end-to-end-v2
- Evaluation dataset: https://idrid.grand-challenge.org/Data/

The pretrained model must be attributed to its original authors and used in accordance with its non-commercial license.

## 3. Installation

From the backend directory:

```bash
python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements-ai.txt
python -m pip check
```

Download the model according to the instructions in `backend/models/README.md`.

The model must be located at:

`backend/models/efficientnetb0_finetuned_patched.keras`

Verify the environment:

```bash
python scripts/check_environment.py
```

Verify the model:

```bash
python scripts/inspect_model.py
```

## 4. Input Specification

| Property | Value |
|---|---|
| Image type | Retinal fundus photograph |
| Intended file formats | JPG, JPEG, PNG |
| Image dimensions | 224 × 224 pixels |
| Color channels | RGB |
| Data type | float32 |
| Pixel range | 0–255 |
| Single-image input shape | (1, 224, 224, 3) |

External photographs of the eye and unrelated images are not valid model inputs.

## 5. Preprocessing Pipeline

The `preprocess_image()` function implements the following operations:

1. Open the image using Pillow.
2. Convert the image to RGB.
3. Resize the image to 224 × 224 pixels using bilinear interpolation.
4. Convert the image to a NumPy array with float32 data type.
5. Apply EfficientNet preprocessing.
6. Add the batch dimension.

Do not manually divide pixel values by 255 because EfficientNet includes internal rescaling.

The exact equivalence of all resizing operations with the original training pipeline remains to be verified.

## 6. Output Specification

The model returns five Softmax scores with an output shape of (1, 5).

| Grade | Label |
|---|---|
| 0 | No DR |
| 1 | Mild NPDR |
| 2 | Moderate NPDR |
| 3 | Severe NPDR |
| 4 | Proliferative DR |

The predicted grade is selected using NumPy argmax.

### Example prediction response

```json
{
    "predicted_grade": 2,
    "predicted_label": "Moderate NPDR",
    "scores": [0.03, 0.07, 0.82, 0.06, 0.02],
    "inference_time": 0.34
}
```

This response is illustrative.

The scores are model outputs, not clinically calibrated probabilities.

## 7. Available Functions

### load_model()

Loads the pretrained Keras model from the local models directory.

Return value: Keras Model object.

### preprocess_image(image_path)

Transforms an image into a model-compatible NumPy array.

Parameter: local image path.

Return value: float32 array with shape (1, 224, 224, 3).

### predict(model, image_path)

Performs image preprocessing, model inference and output processing.

Parameters:

- model: loaded Keras model.
- image_path: local path to the image.

Return value: Python dictionary containing predicted grade, predicted label, scores and inference time.

## 8. Backend Integration

The inference functions are available in `backend/scripts/predict_image.py`.

Example usage from the backend directory:

```python
from scripts.predict_image import load_model, predict

model = load_model()

result = predict(model, "path/to/image.jpg")

print(result)
```

The FastAPI application should load the model once during server startup and reuse it for subsequent prediction requests.

The API must handle invalid uploads, unsupported inputs, missing files and inference errors.

The current AI engine does not independently verify whether an uploaded image is a valid retinal fundus photograph.

## 9. Initial Evaluation Results

The model was evaluated on 15 IDRiD images, with three images per class.

| Metric | Result |
|---|---:|
| Images tested | 15 |
| Correct predictions | 7 |
| Incorrect predictions | 8 |
| Accuracy | 46.67% |
| Quadratic Weighted Kappa | 0.8533 |
| Macro F1-score | 0.35 |
| Accuracy within one grade | 93.33% |
| Average inference time | 0.34 seconds |

### Per-class recall

| Grade | Recall |
|---|---:|
| 0 | 100% |
| 1 | 0% |
| 2 | 0% |
| 3 | 66.67% |
| 4 | 66.67% |

The model operates successfully on a local CPU. However, its ability to identify mild and moderate diabetic retinopathy was insufficient on this evaluation sample.

Four images containing diabetic retinopathy were incorrectly classified as No DR.

Detailed results are available in `docs/sprint-1/model-testing.md`.

## 10. Limitations

- Small initial evaluation sample.
- Low exact classification accuracy.
- Significant difficulties identifying intermediate disease grades.
- Potential distribution shift between APTOS and IDRiD.
- No independent clinical validation.
- No automatic fundus image quality assessment.
- No calibrated clinical confidence scores.
- No assessment of diabetic macular oedema.

The model is provisionally retained for the academic MVP. A more comprehensive evaluation is planned during US15.

## 11. Security and Privacy

- Do not upload patient images to the GitHub repository.
- Use authorized public datasets for development and testing.
- Do not commit virtual environments or large model files.
- Verify model file integrity using the recorded checksum.
- Validate uploaded files before performing inference.
- Do not expose confidential image data in application logs.

## 12. Disclaimer

sweetEyes is an academic prototype intended exclusively for educational and experimental purposes.

It is not a medical diagnostic device. Its predictions must not be used to make clinical decisions, exclude disease or determine treatment.
