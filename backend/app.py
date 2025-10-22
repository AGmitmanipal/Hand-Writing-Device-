from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import joblib
import time

app = Flask(__name__)
CORS(app)

# Load model & scaler once
model = joblib.load("model.pkl")
scaler = joblib.load("scaler.pkl")

@app.route('/predict', methods=['POST'])
def predict():
    start_time = time.time()
    try:
        data = request.get_json()
        required_keys = ["ax", "ay", "az", "gx", "gy", "gz"]

        # Validate input
        if not data or not all(k in data for k in required_keys):
            return jsonify({"error": "Missing one or more input fields"}), 400

        # Convert to float array
        inputs = np.array([[float(data[k]) for k in required_keys]])
        
        # Scale inputs
        scaled_inputs = scaler.transform(inputs)

        # Predict
        prediction = model.predict(scaled_inputs)[0] * 100  # 0-100 scale

        elapsed = time.time() - start_time
        print(f"Prediction: {prediction:.2f}, Time: {elapsed:.4f}s")

        return jsonify({
            "ability_score": round(float(prediction), 2),
            "time_taken": round(elapsed, 4)
        })

    except Exception as e:
        print("Server error:", e)
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True, threaded=True)


