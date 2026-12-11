import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from train_model import DATA_PATH, train


class TrainingWorkflowTest(unittest.TestCase):
    def test_training_saves_artifacts_and_compares_baselines(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            metadata = train(artifact_dir=Path(temp_dir))

            for name in ("model.pkl", "scaler.pkl", "model_metadata.json"):
                self.assertTrue((Path(temp_dir) / name).is_file())

        self.assertEqual(metadata["training_dataset"], str(DATA_PATH.relative_to(DATA_PATH.parents[2])))
        self.assertTrue(metadata["data_provenance"]["synthetic"])
        self.assertEqual(metadata["training_rows_used"], 800)
        self.assertEqual(metadata["test_rows_used"], 200)

        for model_name in ("random_forest", "training_mean_baseline"):
            for metric in ("r2", "mae", "rmse"):
                self.assertIn(metric, metadata["metrics"]["holdout"][model_name])
                self.assertIn(metric, metadata["metrics"]["training_cross_validation"][model_name])
                self.assertIn("mean", metadata["metrics"]["training_cross_validation"][model_name][metric])
                self.assertIn("std", metadata["metrics"]["training_cross_validation"][model_name][metric])


if __name__ == "__main__":
    unittest.main()
