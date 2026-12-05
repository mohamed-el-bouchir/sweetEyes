# Sweet Eyes

Sweet Eyes is a React-based web interface for a medical-imaging application designed to help clinicians and researchers assess diabetic retinopathy (DR) from retinal fundus photographs using a pre-trained **EfficientNet-B0** 5-class severity grading model.

> **Status Notice:** The FastAPI inference backend is currently **pending implementation**. The frontend is configured to target the placeholder endpoint `http://localhost:8000/predict` via `REACT_APP_API_URL`.

> **Clinical Disclaimer:** Sweet Eyes and its underlying EfficientNet-B0 model are intended for research and educational decision-support only and are **not validated for clinical diagnosis**. All predictions must be reviewed by a qualified ophthalmologist or healthcare professional.

## Features

- **Landing Page (`/`)**: Friendly overview of Sweet Eyes, brief explanation of diabetic retinopathy, 5-class grading scale reference, usage steps, and a "Get Started" navigation button.
- **Image Import & Editing (`/analyze`)**:
  - Upload retinal fundus images (`image/*`) via file picker or drag-and-drop.
  - Interactive rectangular crop (`react-easy-crop`) with zoom and aspect-ratio controls (`1:1`, `4:3`, `16:9`).
  - 90-degree clockwise and counter-clockwise rotation controls.
  - Client-side canvas processing to export the edited image as a JPEG `Blob`/`File` before upload.
- **API Integration Stub & Results**:
  - Sends `multipart/form-data` (field `image`) via `POST` to `${REACT_APP_API_URL}/predict`.
  - Displays an accessible loading spinner, friendly error states, and severity-mapped results (Grades 0 to 4 with clinical descriptions and confidence percentage).

## Model Specifications

| Property | Value |
| :--- | :--- |
| Architecture | EfficientNet-B0 |
| Input Shape | `224 x 224 x 3` RGB |
| Output | 5-class softmax (Grades 0 to 4) |
| Training Dataset | APTOS-2019 Blindness Detection |

### Severity Grading Scale

| Grade | Label | Clinical Description |
| :--- | :--- | :--- |
| `0` | No DR | No apparent retinopathy |
| `1` | Mild | Mild non-proliferative diabetic retinopathy |
| `2` | Moderate | Moderate non-proliferative diabetic retinopathy |
| `3` | Severe | Severe non-proliferative diabetic retinopathy |
| `4` | Proliferative | Proliferative diabetic retinopathy |

## Getting Started

### Prerequisites

- Node.js >= 18
- npm >= 9

### Installation

```bash
npm install
```

### Configuration

Copy `.env.example` to `.env` (already included for local development) and set `REACT_APP_API_URL` to your FastAPI server URL:

```env
REACT_APP_API_URL=http://localhost:8000
```

Centralized endpoint configuration lives in `src/config/api.js`, allowing the backend URL to be swapped without modifying UI components.

### Development & Build

```bash
# Start local development server
npm run dev

# Run ESLint
npm run lint

# Build for production
npm run build
```

## Expected FastAPI Contract

- **Endpoint**: `POST /predict`
- **Request**: `multipart/form-data` with file field `image`
- **Response (`200 OK`)**:

```json
{
  "grade": 2,
  "confidence": 0.91
}
```
