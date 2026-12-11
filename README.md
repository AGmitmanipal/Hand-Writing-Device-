# Hand-Writing Device — Sensor Scoring Prototype

A portfolio prototype demonstrating a React frontend, REST APIs, MongoDB persistence, and a reproducible scikit-learn training/inference workflow.

> **Safety and data notice:** The model uses generated synthetic data and a proxy target. It is not clinically validated and must not be used to make health, injury, or treatment decisions. The participant form stores names and gender in MongoDB; do not enter real personal or health data into this demo.

## Objective

The project explores the software flow of submitting six accelerometer/gyroscope feature values to an ML API and returning a demo score. The current UI requires manually entered values. It does **not** connect to a physical sensor or measure handwriting.

## Architecture

```text
React + Vite browser
  ├── participant details ──> Express API ──> MongoDB
  └── six numeric features ─> Flask API ────> StandardScaler + Random Forest
                                              └── model metadata
```

## What is implemented

- React pages for participant entry, project information, instructions, and manual feature entry.
- Express/Mongoose API with required-field validation and database health reporting.
- Flask API with JSON/type/finite-number validation, model health, model metadata, and prediction endpoints.
- A reproducible training script that writes model, scaler, and metadata into `models/current/`.
- Holdout and training-only cross-validation reports comparing the Random Forest with a training-mean baseline.
- Docker Compose configuration for frontend, user API, ML API, and MongoDB.

## What is not implemented

- Physical sensor, serial/USB/Bluetooth acquisition, hardware drivers, or calibration.
- Real participant data, a validated writing-ability measure, clinical prediction, or clinical validation.
- Authentication/authorization, consent and deletion workflows, and production-grade protection for personal data.
- Public deployment infrastructure, HTTPS, monitoring, or backups.

## Repository layout

```text
backend/
  ml-api/                 Flask API, training workflow, tests, requirements
  user-api/               Express/Mongoose API
data/synthetic/           Generated/demo CSVs
deploy/                   Dockerfiles and Nginx configuration
models/current/            Active API model, scaler, metadata
models/legacy/             Older notebook-produced artifacts
notebooks/                 Original exploratory notebook
public/, src/              Vite/React application
docker-compose.yml
package.json               Frontend and repository-level commands
```

## Technology

- React 19, React Router, Vite, Tailwind CSS
- Node.js, Express, Mongoose, MongoDB
- Python 3.11+, Flask, NumPy, pandas, scikit-learn, Joblib
- Docker Compose and Nginx

## Run locally

### Prerequisites

- Node.js 20.19+ or 22.12+
- Python 3.11+
- MongoDB running locally (or set `MONGO_URI`)

### Install

Run from the repository root:

```powershell
npm install
python -m pip install -r backend/ml-api/requirements.txt
Copy-Item .env.example .env
```

Vite reads the root `.env`. The backend `.env.example` files are configuration references; Python and Node scripts do not automatically load `.env` files. For custom backend settings, export variables in the terminal that starts the relevant service. Defaults use:

- Frontend: `http://localhost:5173`
- Express user API: `http://localhost:3000`
- Flask ML API: `http://localhost:5000`
- MongoDB: `mongodb://127.0.0.1:27017/handInjury`

For example, set a MongoDB URI before starting the user API:

```powershell
$env:MONGO_URI="mongodb://127.0.0.1:27017/handInjury"
$env:FRONTEND_ORIGIN="http://localhost:5173"
```

### Start services

Start MongoDB, then run each command in its own terminal, from the repository root:

```powershell
npm run dev
```

```powershell
npm run server
```

```powershell
npm run api
```

Open `http://localhost:5173`. Saving participant details requires the user API and MongoDB. The dashboard also links directly to the manual prediction demo, which does not require the database.

## API examples

### Flask ML API

- `GET /health` — returns readiness; status is `503` if required model artifacts are unavailable.
- `GET /model` — returns model parameters, holdout/CV metrics, runtime versions, and synthetic-data provenance.
- `POST /predict` — expects a JSON object with six finite JSON numbers.

Request:

```json
{
  "ax": 1,
  "ay": 2,
  "az": 3,
  "gx": 4,
  "gy": 5,
  "gz": 6
}
```

Response shape:

```json
{
  "ability_score": 73.86,
  "score_type": "synthetic_proxy_score",
  "time_taken": 0.01
}
```

This sample score is from a local run; request time varies. `ability_score` is retained as a compatibility field name. The result is a synthetic proxy score on a 0–100 scale, **not** a validated measure or probability.

### Express user API

- `GET /health` — returns `503` while MongoDB is disconnected.
- `POST /user` — accepts `firstName`, `lastName`, and `gender` text fields; returns `503` when the database is unavailable.

## ML workflow and measured results

The source file `data/synthetic/writing_probability_data.csv` has 1,000 generated rows. Its `probability_of_writing` column is a synthetic proxy derived from generated accelerometer/gyroscope magnitudes; it is not a measured outcome. The six input columns are `ax`, `ay`, `az`, `gx`, `gy`, `gz`.

The training script:

1. Uses a fixed 80/20 train/test split (`random_state=42`).
2. Fits `StandardScaler` using only the training partition.
3. Compares a 150-tree `RandomForestRegressor` against a `DummyRegressor(strategy="mean")` baseline, using the same split.
4. Runs 5-fold shuffled cross-validation on the training partition. The scaler is inside a pipeline for CV, so it is fit independently within each fold.
5. Saves parameters, features, provenance, runtime versions, holdout metrics, and CV mean/standard deviation to `models/current/model_metadata.json`.

Metrics below were produced by running `npm run train` in this repository. Errors are in proxy-target units; lower MAE/RMSE is better. R² can be negative when a model performs worse than a constant mean predictor.

### Holdout test set (200 rows)

| Model | R² | MAE | RMSE |
|---|---:|---:|---:|
| Random Forest | 0.7506 | 0.0472 | 0.0591 |
| Training-mean baseline | -0.0116 | 0.0960 | 0.1190 |

### 5-fold CV on training data (800 rows)

Values are mean ± standard deviation across folds:

| Model | R² | MAE | RMSE |
|---|---:|---:|---:|
| Random Forest | 0.7436 ± 0.0252 | 0.0493 ± 0.0019 | 0.0613 ± 0.0027 |
| Training-mean baseline | -0.0080 ± 0.0071 | 0.0975 ± 0.0037 | 0.1218 ± 0.0044 |

These metrics only indicate how the estimators fit this generated dataset. They provide no evidence of real-world handwriting ability, injury risk, or clinical usefulness.

Retrain and refresh all three active artifacts:

```powershell
npm run train
```

## Checks

```powershell
npm run lint
npm run build
npm run test:api
```

The API tests cover valid prediction, missing fields, non-object JSON, invalid/non-finite values, model unavailability, health, and model metadata. Training tests exercise artifact output and baseline/CV metric shape using the checked-in synthetic data.

## Docker

With Docker Engine/Desktop running:

```powershell
docker compose config
docker compose up --build
```

Open `http://localhost`. Compose exposes the frontend on port 80, user API on 3000, and ML API on 5000; MongoDB is internal to the Compose network with a persistent named volume.

```powershell
docker compose down
```

Add `-v` only if you intend to delete the persisted MongoDB data.

## Security and production limitations

- The user API stores personally identifying names and gender without authentication, consent capture, retention/deletion controls, or encryption at rest. It is not suitable for real participant data as-is.
- Do not expose the APIs publicly without authentication/authorization, TLS, rate limits, secure secret management, monitoring, backups, and a security review.
- Python pickle/joblib artifacts must only be loaded from trusted sources.
- The generated dataset and target are demo-only. Real use would require ethically collected representative data, a defensible target/measurement protocol, independent validation, and appropriate regulatory/legal review.
- The Docker setup is a local demonstration, not a hardened production deployment.

## Valuable next steps

1. Add a documented sensor data contract and hardware acquisition only after selecting and validating actual hardware.
2. Replace the synthetic target with an ethically approved, measured dataset and subject-independent evaluation.
3. Add authentication, consent/privacy workflows, and automated integration tests for MongoDB and the user API.
