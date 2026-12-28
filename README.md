# IntelliCrux-Net++ Brain MRI Classification

IntelliCrux-Net++ is an educational web application for classifying brain MRI
images. It combines a React frontend with a FastAPI backend that runs a
TensorFlow/Keras model and returns a predicted class with a confidence score.

> **Educational use only:** This project is not a medical device and its
> predictions are not a diagnosis. Do not use it to make treatment decisions.

## Live frontend

[Open the deployed application](https://brain-tumor-classification-apps-3.onrender.com/)

The live URL serves the frontend. Image predictions require a publicly
reachable backend API. The frontend currently sends predictions to
`http://localhost:8000/predict`, so update the frontend API URL and the backend
CORS allowlist before using predictions from the deployed site.

## Application screenshot

![IntelliCrux-Net++ home page](screenshots/homepage.png)

## Features

- Upload an MRI image for classification.
- Return one of four classes: glioma, meningioma, no tumor, or pituitary tumor.
- Display the prediction and model confidence.
- Keep a searchable prediction history in browser local storage.
- Export a result summary as a PDF.

## Technology

- **Frontend:** React 19, React Router, Axios, and Create React App.
- **Backend:** Python, FastAPI, Uvicorn, TensorFlow/Keras, Pillow, and NumPy.
- **Model:** `backends\src\models\resnet50v2_best.h5`, tracked with Git LFS.

The API converts uploaded images to RGB, resizes them to 244 x 244 pixels, and
normalizes pixel values before inference.

## Run locally

### Requirements

- Node.js and npm
- Python 3.10.12 (the configured deployment version)
- Git LFS

After cloning, download the model from the repository root:

```powershell
git lfs install
git lfs pull
```

### Start the backend

From the repository root:

```powershell
cd backends\src
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

The interactive API documentation is available at
[http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs).

### Start the frontend

In a second terminal, from the repository root:

```powershell
cd frontend
npm ci
npm start
```

Open [http://localhost:3000](http://localhost:3000). The frontend posts images
to the backend's `/predict` endpoint.

## API

`POST /predict` accepts an image in the `file` field of a
`multipart/form-data` request and returns a prediction and confidence:

```json
{
  "prediction": "Glioma",
  "confidence": "92.30%"
}
```

## Repository layout

- `frontend\` - React application and static assets
- `backends\src\` - FastAPI application, dependencies, and model
- `screenshots\` - project screenshots

## Privacy and limitations

Uploaded images are sent to the configured backend for inference. Prediction
history is stored in the browser's local storage. Only use data you are
authorized to process, and do not upload real patient information without
appropriate safeguards.
