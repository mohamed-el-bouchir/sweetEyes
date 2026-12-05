# Pretrained AI Model

## Model information

| Property | Value |
|---|---|
| Model | Retinal Triage EfficientNet-B0 |
| Author | manudaza |
| Architecture | EfficientNet-B0 |
| Framework | TensorFlow / Keras |
| Training dataset | APTOS 2019 |
| File | efficientnetb0_finetuned_patched.keras |
| Size | Approximately 23.4 MB |
| License | CC BY-NC 4.0 |

## Source

https://huggingface.co/manudaza/retinal-triage-efficientnetb0

Repository revision:

`69e8cfcdd9342900254065c089996eb6adb3e634`

## Download

Run the following command from the project's `backend/models/` directory:

```bash
curl -fL --retry 3 \
"https://huggingface.co/manudaza/retinal-triage-efficientnetb0/resolve/69e8cfcdd9342900254065c089996eb6adb3e634/efficientnetb0_finetuned_patched.keras" \
-o efficientnetb0_finetuned_patched.keras
```

## Integrity verification

After downloading the model, verify its SHA-256 checksum against the project's recorded checksum:

```bash
sha256sum -c SHA256SUMS
```

## Model input

- Retinal fundus photograph.
- RGB image.
- Dimensions: 224 × 224 × 3.

## Model output

Five classification scores corresponding to the following grades:

- 0: No DR
- 1: Mild NPDR
- 2: Moderate NPDR
- 3: Severe NPDR
- 4: Proliferative DR

## Git policy

The model binary is excluded from Git using `.gitignore`.

Each team member must download the same model revision locally.

## Attribution and limitations

The pretrained model is provided by manudaza under the CC BY-NC 4.0 license.

https://creativecommons.org/licenses/by-nc/4.0/

RetinaScan AI is a noncommercial academic prototype and is not a clinically validated diagnostic device.

Local inference compatibility and model performance will be evaluated in subsequent tasks.
