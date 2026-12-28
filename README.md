# Brain Tumor Classification

A React frontend and FastAPI backend for classifying brain MRI images into
glioma, meningioma, no tumor, and pituitary tumor categories.

> This project is for educational use only. Its predictions are not a medical
> diagnosis and must not be used to make treatment decisions.

## Application Screenshot

![IntelliCrux-Net++ home page](screenshots/homepage.png)

## Requirements

- Node.js and npm
- Python 3.10.12 for the configured Render deployment
- Python 3.14 dependencies are defined, but model loading and inference are
  not yet validated on Python 3.14
- Git LFS for downloading the model file from a fresh clone

## Run locally

### Backend

From the repository root, install the Python dependencies and start the API:

```powershell
cd backends\src
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

The backend loads `models\resnet50v2_best.h5` when it starts. The requirements
select a NumPy version compatible with the active Python version. After
cloning, run `git lfs install` and `git lfs pull` from the repository root to
fetch the model.

### Frontend

In a second terminal, from the repository root:

```powershell
cd frontend
npm ci
npm start
```

Open [http://localhost:3000](http://localhost:3000). The frontend sends MRI
uploads to `http://localhost:8000/predict`.

## Project layout

- `frontend\` - React application
- `backends\src\` - FastAPI application, dependencies, and model

## Model and privacy

The model is stored with Git LFS because of its size. Uploaded images are sent
to the configured backend for prediction; do not use real patient data unless
you have appropriate authorization and safeguards.
