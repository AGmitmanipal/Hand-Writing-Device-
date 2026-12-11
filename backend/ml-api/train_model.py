import json
import platform
import sys
from pathlib import Path

import joblib
import numpy
import pandas as pd
import scipy
import sklearn
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler


BASE_DIR = Path(__file__).resolve().parent
REPOSITORY_DIR = BASE_DIR.parents[1]
DATA_PATH = REPOSITORY_DIR / "data" / "synthetic" / "writing_probability_data.csv"
ARTIFACT_DIR = REPOSITORY_DIR / "models" / "current"
FEATURE_COLUMNS = ["ax", "ay", "az", "gx", "gy", "gz"]
TARGET_COLUMN = "probability_of_writing"
TEST_SIZE = 0.2
RANDOM_STATE = 42


def load_and_validate_data():
    if not DATA_PATH.exists():
        raise FileNotFoundError(f"Training dataset not found: {DATA_PATH}")

    data = pd.read_csv(DATA_PATH)
    missing_columns = [
        column
        for column in FEATURE_COLUMNS + [TARGET_COLUMN]
        if column not in data.columns
    ]
    if missing_columns:
        raise ValueError(f"Missing required columns: {missing_columns}")

    data = data[FEATURE_COLUMNS + [TARGET_COLUMN]].dropna()
    if len(data) < 20:
        raise ValueError("At least 20 complete training rows are required")
    if not (
        data[FEATURE_COLUMNS + [TARGET_COLUMN]]
        .apply(lambda column: numpy.isfinite(column.astype(float)))
        .to_numpy()
        .all()
    ):
        raise ValueError("Training data contains non-finite values")
    if data[TARGET_COLUMN].min() < 0 or data[TARGET_COLUMN].max() > 1:
        raise ValueError("probability_of_writing must be in the range [0, 1]")

    return data


def train():
    data = load_and_validate_data()
    X = data[FEATURE_COLUMNS]
    y = data[TARGET_COLUMN]

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=TEST_SIZE,
        random_state=RANDOM_STATE,
    )

    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)

    model = RandomForestRegressor(n_estimators=150, random_state=RANDOM_STATE)
    model.fit(X_train_scaled, y_train)

    predictions = model.predict(X_test_scaled)
    metrics = {
        "r2": float(r2_score(y_test, predictions)),
        "mae": float(mean_absolute_error(y_test, predictions)),
        "rmse": float(mean_squared_error(y_test, predictions) ** 0.5),
    }

    ARTIFACT_DIR.mkdir(parents=True, exist_ok=True)
    joblib.dump(model, ARTIFACT_DIR / "model.pkl")
    joblib.dump(scaler, ARTIFACT_DIR / "scaler.pkl")

    metadata = {
        "model_type": "RandomForestRegressor",
        "model_parameters": model.get_params(),
        "training_dataset": str(DATA_PATH.relative_to(REPOSITORY_DIR)),
        "training_rows": int(len(data)),
        "training_rows_used": int(len(X_train)),
        "test_rows_used": int(len(X_test)),
        "test_size": TEST_SIZE,
        "random_state": RANDOM_STATE,
        "feature_columns": FEATURE_COLUMNS,
        "target_column": TARGET_COLUMN,
        "target_unit": "probability_scaled_to_0_100",
        "metrics": metrics,
        "runtime": {
            "python": platform.python_version(),
            "numpy": numpy.__version__,
            "scipy": scipy.__version__,
            "scikit_learn": sklearn.__version__,
        },
        "data_provenance": {
            "synthetic": True,
            "source_notebook": "notebooks/original_training.ipynb",
            "clinical_validation": False,
            "warning": "Demo-only proxy. Not for medical use.",
        },
    }
    (ARTIFACT_DIR / "model_metadata.json").write_text(
        json.dumps(metadata, indent=2),
        encoding="utf-8",
    )

    print(json.dumps(metadata, indent=2))
    return metadata


if __name__ == "__main__":
    try:
        train()
    except Exception as exc:
        print(f"Training failed: {exc}", file=sys.stderr)
        raise
