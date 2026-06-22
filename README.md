# NutriScan (React + Python)

This project includes:

- `frontend/`: React (Vite) web app
- `backend/`: Python Flask API

## Run backend

1. Open terminal in `backend/`
2. Install dependencies:
   - `pip install -r requirements.txt`
3. Start server:
   - `python app.py`

Backend runs on `http://localhost:5000`.

### Food detection (image-based)

Scan sends the **photo** to the backend. A CLIP vision model classifies the dish from pixels (not the filename).

First scan downloads the model (~600MB) and may take 30–60 seconds. Later scans are faster.

Install backend dependencies:

```bash
pip install -r requirements.txt
```

If `torch` install fails on Windows, try:

```bash
pip install torch --index-url https://download.pytorch.org/whl/cpu
pip install -r requirements.txt
```

## Run frontend

1. Open terminal in `frontend/`
2. Install dependencies:
   - `npm install`
3. Start app:
   - `npm run dev`

Frontend usually runs on `http://localhost:5173`.

## Current flow implemented

1. User enters required profile details.
2. User saves profile.
3. Scan Food screen appears.
4. App asks for camera permission before scan.
5. Scan result shows nutrition details.

## Requested UI updates included

- Removed **Weekly calorie intake** section.
- Changed **AI tip of the day** to **Tip of the day**.
