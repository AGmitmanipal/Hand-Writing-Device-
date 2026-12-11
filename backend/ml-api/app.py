import logging
import json
import os
import time
from pathlib import Path

import joblib
import numpy as np
from flask import Flask, jsonify, request
from flask_cors import CORS

BASE_DIR = Path(__file__).resolve().parent
REPOSITORY_DIR = BASE_DIR.parents[1]
ARTIFACT_DIR = REPOSITORY_DIR / "models" / "current"
ALLOWED_ORIGIN = os.getenv("FRONTEND_ORIGIN", "http://localhost:5173")

app = Flask(__name__)
CORS(app, origins=[ALLOWED_ORIGIN])
logging.basicConfig(level=logging.INFO)

try:
    model = joblib.load(ARTIFACT_DIR / "model.pkl")
    scaler = joblib.load(ARTIFACT_DIR / "scaler.pkl")
    metadata = json.loads((ARTIFACT_DIR / "model_metadata.json").read_text(encoding="utf-8"))
except Exception as exc:
    model = None
    scaler = None
    metadata = None
    logging.exception("Unable to load ML artifacts: %s", exc)

REQUIRED_KEYS = ("ax", "ay", "az", "gx", "gy", "gz")

@app.route("/health", methods=["GET"])
def health():
    return jsonify({
        "status": "ok" if model is not None and scaler is not None else "degraded",
        "model_loaded": model is not None,
        "scaler_loaded": scaler is not None,
    }), 200 if model is not None and scaler is not None else 503


@app.route("/model", methods=["GET"])
def model_details():
    if metadata is None:
        return jsonify({"error": "Model metadata unavailable"}), 503
    return jsonify(metadata)


@app.route("/predict", methods=["POST"])
def predict():
    start_time = time.perf_counter()
    try:
        data = request.get_json(silent=True)
        if not data:
            return jsonify({"error": "No input data provided"}), 400

        missing_keys = [key for key in REQUIRED_KEYS if key not in data]
        if missing_keys:
            return jsonify({"error": f"Missing fields: {missing_keys}"}), 400

        if model is None or scaler is None:
            return jsonify({"error": "Prediction service is unavailable"}), 503

        try:
            inputs = np.array([[float(data[key]) for key in REQUIRED_KEYS]], dtype=float)
        except (TypeError, ValueError):
            return jsonify({"error": "All sensor values must be valid numbers"}), 400

        if not np.isfinite(inputs).all():
            return jsonify({"error": "Sensor values must be finite numbers"}), 400

        scaled_inputs = scaler.transform(inputs)
        prediction = float(model.predict(scaled_inputs)[0])
        ability_score = round(float(np.clip(prediction * 100, 0, 100)), 2)

        elapsed = time.perf_counter() - start_time
        logging.info("Prediction: %.2f, Time: %.4fs", ability_score, elapsed)

        return jsonify({"ability_score": ability_score, "time_taken": round(elapsed, 4)})

    except Exception:
        logging.exception("Prediction request failed")
        return jsonify({"error": "Server error"}), 500


if __name__ == "__main__":
    app.run(
        host=os.getenv("FLASK_HOST", "127.0.0.1"),
        port=int(os.getenv("FLASK_PORT", "5000")),
        debug=os.getenv("FLASK_DEBUG", "0") == "1",
    )
