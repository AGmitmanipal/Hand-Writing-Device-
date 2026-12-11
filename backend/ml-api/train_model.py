import json
import platform
import sys
from pathlib import Path

import joblib
import numpy
import numpy as np
import pandas as pd
import scipy
import sklearn
from sklearn.ensemble import RandomForestRegressor
from sklearn.dummy import DummyRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from sklearn.model_selection import KFold, cross_validate, train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler


BASE_DIR = Path(__file__).resolve().parent
REPOSITORY_DIR = BASE_DIR.parents[1]
DATA_PATH = REPOSITORY_DIR / "data" / "synthetic" / "writing_probability_data.csv"
ARTIFACT_DIR = REPOSITORY_DIR / "models" / "current"
FEATURE_COLUMNS = ["ax", "ay", "az", "gx", "gy", "gz"]
TARGET_COLUMN = "probability_of_writing"
TEST_SIZE = 0.2
RANDOM_STATE = 42
CV_FOLDS = 5


def regression_metrics(y_true, predictions):
    return {
        "r2": float(r2_score(y_true, predictions)),
        "mae": float(mean_absolute_error(y_true, predictions)),
        "rmse": float(mean_squared_error(y_true, predictions) ** 0.5),
    }


def cross_validation_metrics(estimator, features, target, folds):
    scores = cross_validate(
        estimator,
        features,
        target,
        cv=folds,
        scoring={
            "r2": "r2",
            "mae": "neg_mean_absolute_error",
            "rmse": "neg_root_mean_squared_error",
        },
        n_jobs=1,
    )
    return {
        metric: {
            "mean": float(np.mean(values)),
            "std": float(np.std(values)),
        }
        for metric, values in (
            ("r2", scores["test_r2"]),
            ("mae", -scores["test_mae"]),
            ("rmse", -scores["test_rmse"]),
        )
    }


def load_and_validate_data(data_path=DATA_PATH):
    if not data_path.exists():
        raise FileNotFoundError(f"Training dataset not found: {data_path}")

    data = pd.read_csv(data_path)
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


def train(data_path=DATA_PATH, artifact_dir=ARTIFACT_DIR):
    data = load_and_validate_data(data_path)
    X = data[FEATURE_COLUMNS]
    y = data[TARGET_COLUMN]

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=TEST_SIZE,
        random_state=RANDOM_STATE,
    )

    X_train_values = X_train.to_numpy(dtype=float)
    X_test_values = X_test.to_numpy(dtype=float)

    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train_values)
    X_test_scaled = scaler.transform(X_test_values)

    model = RandomForestRegressor(n_estimators=150, random_state=RANDOM_STATE)
    model.fit(X_train_scaled, y_train)

    random_forest_predictions = model.predict(X_test_scaled)
    baseline_predictions = np.full(len(y_test), float(y_train.mean()))
    folds = KFold(n_splits=CV_FOLDS, shuffle=True, random_state=RANDOM_STATE)
    forest_pipeline = make_pipeline(
        StandardScaler(),
        RandomForestRegressor(n_estimators=150, random_state=RANDOM_STATE),
    )
    baseline = DummyRegressor(strategy="mean")
    training_cv_features = X_train_values

    artifact_dir.mkdir(parents=True, exist_ok=True)
    joblib.dump(model, artifact_dir / "model.pkl")
    joblib.dump(scaler, artifact_dir / "scaler.pkl")

    metadata = {
        "model_type": "RandomForestRegressor",
        "model_parameters": model.get_params(),
        "training_dataset": str(data_path.relative_to(REPOSITORY_DIR)),
        "training_rows": int(len(data)),
        "training_rows_used": int(len(X_train)),
        "test_rows_used": int(len(X_test)),
        "test_size": TEST_SIZE,
        "random_state": RANDOM_STATE,
        "feature_columns": FEATURE_COLUMNS,
        "target_column": TARGET_COLUMN,
        "target_unit": "synthetic_proxy_target_fraction_0_to_1",
        "api_output_scale": "synthetic_proxy_score_0_to_100",
        "metrics": {
            "holdout": {
                "random_forest": regression_metrics(y_test, random_forest_predictions),
                "training_mean_baseline": regression_metrics(y_test, baseline_predictions),
            },
            "training_cross_validation": {
                "folds": CV_FOLDS,
                "random_forest": cross_validation_metrics(
                    forest_pipeline, training_cv_features, y_train, folds
                ),
                "training_mean_baseline": cross_validation_metrics(
                    baseline, training_cv_features, y_train, folds
                ),
            },
        },
        "baseline": {
            "model_type": "DummyRegressor",
            "strategy": "mean",
            "description": "Predicts the mean target value from the training partition.",
        },
        "cross_validation_note": (
            "Cross-validation uses only the training partition; the scaler is fitted "
            "inside each fold. These results describe synthetic data only."
        ),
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
    (artifact_dir / "model_metadata.json").write_text(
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
