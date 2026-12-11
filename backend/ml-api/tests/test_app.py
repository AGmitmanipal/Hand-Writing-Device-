import unittest
from pathlib import Path
import sys
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

import app as ml_api
from app import app


class PredictionApiTest(unittest.TestCase):
    def setUp(self):
        self.client = app.test_client()

    def test_health_endpoint(self):
        response = self.client.get("/health")
        self.assertEqual(response.status_code, 200)

    def test_missing_fields(self):
        response = self.client.post("/predict", json={"ax": 1})
        self.assertEqual(response.status_code, 400)
        self.assertIn("Missing fields", response.get_json()["error"])

    def test_rejects_non_object_json(self):
        response = self.client.post("/predict", json=["not", "an", "object"])
        self.assertEqual(response.status_code, 400)
        self.assertIn("JSON object", response.get_json()["error"])

    def test_rejects_boolean_sensor_values(self):
        payload = {key: 1 for key in ("ax", "ay", "az", "gx", "gy", "gz")}
        payload["ax"] = True
        response = self.client.post("/predict", json=payload)
        self.assertEqual(response.status_code, 400)
        self.assertIn("JSON numbers", response.get_json()["error"])

    def test_model_endpoint_reports_demo_provenance(self):
        response = self.client.get("/model")
        self.assertEqual(response.status_code, 200)
        metadata = response.get_json()
        self.assertEqual(metadata["model_type"], "RandomForestRegressor")
        self.assertTrue(metadata["data_provenance"]["synthetic"])

    def test_valid_sensor_values_return_score(self):
        payload = {key: 1 for key in ("ax", "ay", "az", "gx", "gy", "gz")}
        response = self.client.post("/predict", json=payload)
        self.assertEqual(response.status_code, 200)
        self.assertGreaterEqual(response.get_json()["ability_score"], 0)
        self.assertLessEqual(response.get_json()["ability_score"], 100)

    def test_rejects_invalid_numbers(self):
        payload = {key: 1 for key in ("ax", "ay", "az", "gx", "gy", "gz")}
        payload["gx"] = "1.25"
        response = self.client.post("/predict", json=payload)
        self.assertEqual(response.status_code, 400)
        self.assertIn("JSON numbers", response.get_json()["error"])

    def test_rejects_non_finite_numbers(self):
        payload = {key: 1 for key in ("ax", "ay", "az", "gx", "gy", "gz")}
        payload["az"] = float("inf")
        response = self.client.post("/predict", json=payload)
        self.assertEqual(response.status_code, 400)
        self.assertIn("finite", response.get_json()["error"])

    def test_unavailable_model_returns_service_unavailable(self):
        payload = {key: 1 for key in ("ax", "ay", "az", "gx", "gy", "gz")}
        with patch.object(ml_api, "model", None), patch.object(ml_api, "scaler", None):
            response = self.client.post("/predict", json=payload)
        self.assertEqual(response.status_code, 503)
        self.assertIn("unavailable", response.get_json()["error"])


if __name__ == "__main__":
    unittest.main()
