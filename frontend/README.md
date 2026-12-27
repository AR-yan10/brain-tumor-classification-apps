# Brain Tumor Classification Frontend

This React app provides the browser interface for uploading an MRI image and
viewing its prediction report. It sends uploads to the FastAPI backend at
`http://localhost:8000/predict`.

## Start the frontend

Install [Node.js](https://nodejs.org/) and npm, then run these commands from
this directory:

```powershell
npm ci
npm start
```

Open [http://localhost:3000](http://localhost:3000). Start the backend first
using the instructions in the repository's [main README](../README.md).

The result is an AI-generated estimate for educational purposes only, not a
medical diagnosis.
