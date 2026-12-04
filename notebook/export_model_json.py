# ============================================================
# EXPORT PARAMETER ANFIS KE JSON UNTUK REACT + VITE
# Jalankan setelah seluruh cell training dan evaluasi selesai.
# ============================================================

from pathlib import Path
import json
import numpy as np

selected_k = 6
expected_features = [
    "thal", "exang", "sex", "slope", "restecg",
    "ca", "cp", "thalach", "trestbps"
]

assert list(selected_features) == expected_features, (
    f"Urutan fitur tidak sesuai: {list(selected_features)}"
)

trained_model = anfis_results[selected_k]

metrics = {}
if "evaluation_df" in globals() and len(evaluation_df):
    for key, value in evaluation_df.iloc[0].to_dict().items():
        if isinstance(value, (int, float, np.integer, np.floating)):
            metrics[key] = float(value)
        else:
            metrics[key] = str(value)

model_json = {
    "model_name": "CardioFuzzy ANFIS Sugeno",
    "n_clusters": selected_k,
    "selected_features": list(selected_features),
    "scaler": {
        # MinMaxScaler.transform(x) = x * scale_ + min_
        "scale": np.asarray(scaler.scale_, dtype=float).tolist(),
        "offset": np.asarray(scaler.min_, dtype=float).tolist(),
        "data_min": np.asarray(scaler.data_min_, dtype=float).tolist(),
        "data_max": np.asarray(scaler.data_max_, dtype=float).tolist()
    },
    "model": {
        "centers": np.asarray(trained_model["centers"], dtype=float).tolist(),
        "sigma": np.asarray(trained_model["sigma"], dtype=float).tolist(),
        "consequent": np.asarray(trained_model["consequent"], dtype=float).tolist()
    },
    "threshold": 0.5,
    "metrics": metrics,
    "dataset": "Heart_disease_cleveland_new.csv",
    "training": {
        "test_size": 0.10,
        "random_state": 42,
        "epochs": 100,
        "learning_rate": 0.01,
        "ridge_alpha": 0.01,
        "sigma_min": 0.05,
        "subtractive_clustering": {
            "ra": 1.0,
            "squash": 1.5,
            "accept_ratio": 0.5,
            "reject_ratio": 0.25
        }
    }
}

output_dir = Path("/kaggle/working") if Path("/kaggle/working").exists() else Path(".")
output_path = output_dir / "anfis_model.json"

with open(output_path, "w", encoding="utf-8") as file:
    json.dump(model_json, file, indent=2, ensure_ascii=False)

print(f"Model JSON berhasil dibuat: {output_path.resolve()}")
print("Urutan fitur:", model_json["selected_features"])
print("Jumlah aturan:", model_json["n_clusters"])
print("Metrik:", model_json["metrics"])
