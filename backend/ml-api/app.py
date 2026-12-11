import json
import logging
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
app.config["MAX_CONTENT_LENGTH"] = 16 * 1024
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


def model_ready():
    return model is not None and scaler is not None and metadata is not None


@app.route("/health", methods=["GET"])
def health():
    return jsonify({
        "status": "ok" if model_ready() else "degraded",
        "model_loaded": model is not None,
        "scaler_loaded": scaler is not None,
        "metadata_loaded": metadata is not None,
    }), 200 if model_ready() else 503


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
        if not isinstance(data, dict):
            return jsonify({"error": "Request body must be a JSON object"}), 400

        missing_keys = [key for key in REQUIRED_KEYS if key not in data]
        if missing_keys:
            return jsonify({"error": f"Missing fields: {missing_keys}"}), 400

        if model is None or scaler is None:
            return jsonify({"error": "Prediction service is unavailable"}), 503

        raw_values = [data[key] for key in REQUIRED_KEYS]
        invalid_fields = [
            key
            for key, value in zip(REQUIRED_KEYS, raw_values)
            if isinstance(value, bool) or not isinstance(value, (int, float))
        ]
        if invalid_fields:
            return jsonify({
                "error": f"Sensor values must be JSON numbers: {invalid_fields}"
            }), 400

        try:
            inputs = np.array([[float(value) for value in raw_values]], dtype=float)
        except (OverflowError, TypeError, ValueError):
            return jsonify({"error": "All sensor values must be finite numbers"}), 400

        non_finite_fields = [
            key for key, value in zip(REQUIRED_KEYS, inputs[0]) if not np.isfinite(value)
        ]
        if non_finite_fields:
            return jsonify({
                "error": f"Sensor values must be finite numbers: {non_finite_fields}"
            }), 400

        scaled_inputs = scaler.transform(inputs)
        prediction = float(model.predict(scaled_inputs)[0])
        ability_score = round(float(np.clip(prediction * 100, 0, 100)), 2)

        elapsed = time.perf_counter() - start_time
        logging.info("Prediction: %.2f, Time: %.4fs", ability_score, elapsed)

        return jsonify({
            "ability_score": ability_score,
            "score_type": "synthetic_proxy_score",
            "time_taken": round(elapsed, 4),
        })

    except Exception:
        logging.exception("Prediction request failed")
        return jsonify({"error": "Server error"}), 500


if __name__ == "__main__":
    app.run(
        host=os.getenv("FLASK_HOST", "127.0.0.1"),
        port=int(os.getenv("FLASK_PORT", "5000")),
        debug=os.getenv("FLASK_DEBUG", "0") == "1",
    )
