# Hand-Writing Device

A full-stack prototype demonstrating a sensor-based ability-score workflow with React, Express, MongoDB, Flask, and scikit-learn.

> **Safety notice:** The included model uses synthetic proxy data and is not clinically validated. It must not be used for diagnosis, treatment, injury prediction, or clinical decisions.

## Repository layout

```text
.
├── backend/
│   ├── ml-api/                 # Flask prediction API and training code
│   │   ├── tests/
│   │   ├── app.py
│   │   ├── train_model.py
│   │   └── requirements.txt
│   └── user-api/               # Express/Mongoose participant API
├── data/
│   └── synthetic/              # Demo-only CSV datasets
├── deploy/                     # Dockerfiles and Nginx configuration
├── models/
│   ├── current/                # Active API model, scaler, and metadata
│   └── legacy/                 # Older notebook-generated artifacts
├── notebooks/                  # Original exploratory training notebook
├── public/                     # Static frontend assets
├── src/                        # React application
├── docker-compose.yml
└── package.json                # Frontend and repository-level scripts
```

The original notebook is retained as a historical reference. Use the maintained, reproducible training script instead.

## Model and training

The current model was trained using `data/synthetic/writing_probability_data.csv`, which contains 1,000 **synthetic** rows. The target, `probability_of_writing`, is a generated proxy, not a measured clinical outcome.

Training workflow:

1. Select the six accelerometer/gyroscope features (`ax`, `ay`, `az`, `gx`, `gy`, `gz`).
2. Split the rows into 80% training and 20% holdout test sets with seed 42.
3. Fit `StandardScaler` on the training features and apply the same transformation to the test set.
4. Train a `RandomForestRegressor` with 150 trees.
5. Record holdout R², MAE, RMSE, input features, data provenance, and runtime versions.

Measured metrics on this synthetic holdout split:

| Metric | Value |
|---|---:|
| R² | 0.7506 |
| MAE | 0.0472 probability units |
| RMSE | 0.0591 probability units |
| Training rows | 800 |
| Test rows | 200 |

Retrain from the repository root:

```powershell
npm run train
```

This refreshes `models/current/model.pkl`, `models/current/scaler.pkl`, and `models/current/model_metadata.json`. The API returns the metadata through `GET /model`.

## Stack and prerequisites

- React 19, React Router, Vite, Tailwind CSS
- Node.js 20.19+ or 22.12+
- Python 3.11 or newer
- Flask, scikit-learn, NumPy, pandas, Joblib
- MongoDB (local development)
- Docker Desktop/Engine and Docker Compose (container deployment)

## Local setup

Install dependencies from the repository root:

```powershell
npm install
python -m pip install -r backend/ml-api/requirements.txt
```

Create the frontend environment file (Vite loads this automatically):

```powershell
Copy-Item .env.example .env
```

The backend `.env.example` files document settings, but the standalone Python and Node commands do not load `.env` files automatically. Defaults work locally without them. To override settings in PowerShell, set environment variables in the terminal where you start the service:

```powershell
$env:MONGO_URI="mongodb://127.0.0.1:27017/handInjury"
$env:FRONTEND_ORIGIN="http://localhost:5173"
$env:FLASK_DEBUG="0"
```

Defaults:

- Frontend: `http://localhost:5173`
- User API: `http://localhost:3000`
- ML API: `http://localhost:5000`
- MongoDB: `mongodb://127.0.0.1:27017/handInjury`

Start MongoDB, then run each service in its own terminal:

```powershell
npm run dev
npm run server
npm run api
```

Open `http://localhost:5173`.

## API overview

### Flask ML API

- `GET /health` — model/scaler readiness
- `GET /model` — model parameters, holdout metrics, runtime versions, and data provenance
- `POST /predict` — score six finite numeric sensor inputs

Example request:

```json
{
  "ax": 1.2,
  "ay": -0.4,
  "az": 9.8,
  "gx": 0.1,
  "gy": -0.2,
  "gz": 0.3
}
```

### Express user API

- `GET /health` — MongoDB connection status
- `POST /user` — store participant name and gender

## Validation

```powershell
npm run lint
npm run build
npm run test:api
```

Retrain and test the ML service:

```powershell
npm run train
npm run test:api
```

## Container deployment

Build and start all services:

```powershell
docker compose up --build
```

Open `http://localhost`. Compose starts the frontend, user API, ML API, and MongoDB. MongoDB data persists in a named volume.

Stop services:

```powershell
docker compose down
```

To also delete the local MongoDB data volume:

```powershell
docker compose down -v
```

## Production limitations

- Synthetic data cannot establish real-world model performance or clinical validity.
- The participant API needs authentication, authorization, consent, and retention/deletion policies before storing real personal data.
- Public deployment also requires HTTPS, secrets management, rate limiting, backups, monitoring, and security review.
- A real use case needs ethically collected representative data, an appropriate clinical protocol, independent validation, and regulatory/legal review.
