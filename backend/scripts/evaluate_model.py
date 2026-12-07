
import csv
from pathlib import Path

import numpy as np

from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix,
    cohen_kappa_score
)

from predict_image import (
    load_model,
    predict,
    CLASS_NAMES
)

BASE_DIR = Path(__file__).resolve().parents[1]

IMAGES_DIR = BASE_DIR / "test_data" / "images"
LABELS_PATH = BASE_DIR / "test_data" / "labels.csv"


def main():

    print("Loading model...")

    model = load_model()

    y_true = []
    y_pred = []
    inference_times = []

    with open(
        LABELS_PATH,
        encoding="utf-8-sig",
        newline=""
    ) as file:

        reader = csv.DictReader(file)

        for row in reader:

            filename = row["filename"]
            true_grade = int(row["grade"])

            if true_grade not in range(5):
                raise ValueError(
                    f"Invalid grade: {true_grade}"
                )

            image_path = IMAGES_DIR / filename

            result = predict(model, image_path)

            predicted_grade = result["predicted_grade"]

            y_true.append(true_grade)
            y_pred.append(predicted_grade)

            inference_times.append(
                result["inference_time"]
            )

            status = (
                "CORRECT"
                if true_grade == predicted_grade
                else "INCORRECT"
            )

            print(
                f"{filename} | "
                f"True: {true_grade} | "
                f"Predicted: {predicted_grade} | "
                f"{status}"
            )

    if not y_true:
        raise ValueError("No test images found")

    labels = [0, 1, 2, 3, 4]

    print("\n=== Evaluation results ===")

    print("Images tested:", len(y_true))

    print(
        "Accuracy:",
        accuracy_score(y_true, y_pred)
    )

    print(
        "QWK:",
        cohen_kappa_score(
            y_true,
            y_pred,
            labels=labels,
            weights="quadratic"
        )
    )

    print("\n=== Classification report ===")

    print(
        classification_report(
            y_true,
            y_pred,
            labels=labels,
            target_names=CLASS_NAMES,
            zero_division=0
        )
    )

    print("\n=== Confusion matrix ===")

    print(
        confusion_matrix(
            y_true,
            y_pred,
            labels=labels
        )
    )

    print(
        "\nAverage inference time:",
        round(np.mean(inference_times), 3),
        "seconds"
    )


if __name__ == "__main__":
    main()
