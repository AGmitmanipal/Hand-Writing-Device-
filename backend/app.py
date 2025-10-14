from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import tensorflow as tf
import joblib

app = Flask(__name__)
CORS(app)

model = tf.keras.models.load_model("ability_predictor.keras")
scaler = joblib.load("scaler.pkl")

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        required_keys = ["ax", "ay", "az", "gx", "gy", "gz"]

        if not all(k in data for k in required_keys):
            return jsonify({"error": "Missing one or more input fields"}), 400

        # Convert to array
        inputs = np.array([[float(data[k]) for k in required_keys]])
        print("Raw inputs:", inputs)

        # 🔹 Scale inputs exactly like training
        scaled_inputs = scaler.transform(inputs)
        print("Scaled inputs:", scaled_inputs)

        prediction = model.predict(scaled_inputs)[0][0] * 100
        print("Prediction:", prediction)

        return jsonify({"ability_score": round(float(prediction), 2)})

    except Exception as e:
        print("Server error:", e)
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True)

