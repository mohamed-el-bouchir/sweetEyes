# US01 — AI Model Testing

## Objective

Validate the technical operation of the pretrained diabetic retinopathy classification model and perform an initial external evaluation.

## Model

- Model: Retinal Triage EfficientNet-B0
- Framework: TensorFlow / Keras
- Training dataset: APTOS 2019
- Evaluation dataset: IDRiD
- Number of test images: 15
- Class distribution: 3 images per class
- Execution environment: Local CPU

## Experimental results

| Metric | Result |
|---|---:|
| Correct predictions | 7/15 |
| Incorrect predictions | 8/15 |
| Accuracy | 46.67% |
| Quadratic Weighted Kappa | 0.8533 |
| Macro F1-score | 0.35 |
| Weighted F1-score | 0.35 |
| Accuracy within one grade | 93.33% |
| Average inference time | 0.34 seconds |

## Per-class performance

| Class | Precision | Recall | F1-score |
|---|---:|---:|---:|
| No DR | 0.43 | 1.00 | 0.60 |
| Mild NPDR | 0.00 | 0.00 | 0.00 |
| Moderate NPDR | 0.00 | 0.00 | 0.00 |
| Severe NPDR | 0.40 | 0.67 | 0.50 |
| Proliferative DR | 0.67 | 0.67 | 0.67 |

## Confusion matrix

| Actual / Predicted | 0 | 1 | 2 | 3 | 4 |
|---|---:|---:|---:|---:|---:|
| 0 | 3 | 0 | 0 | 0 | 0 |
| 1 | 3 | 0 | 0 | 0 | 0 |
| 2 | 1 | 0 | 0 | 2 | 0 |
| 3 | 0 | 0 | 0 | 2 | 1 |
| 4 | 0 | 0 | 0 | 1 | 2 |

## Observations

- The model was successfully loaded and executed.
- Image preprocessing and inference are operational.
- Seven of the eight incorrect predictions differ from the actual grade by only one level.
- The model has significant difficulties identifying mild and moderate diabetic retinopathy.
- Four images containing diabetic retinopathy were incorrectly classified as No DR.
- The average inference time is encouraging for integration into a local web application.

## Limitations

- Small evaluation sample.
- Potential distribution shift between APTOS and IDRiD.
- Low recall for intermediate disease grades.
- Exact equivalence of all preprocessing operations remains to be verified.
- No clinical validation.

## Conclusion

The functional inference test was successful. However, predictive performance remains limited and requires further evaluation.

The model is provisionally retained for integration into the RetinaScan AI academic prototype.

A more comprehensive evaluation will be conducted during US15.

The application must not be used for medical diagnosis.
