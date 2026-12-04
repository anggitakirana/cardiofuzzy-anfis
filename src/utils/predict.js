import model from "../data/anfis_model.json";

export const DEFAULT_VALUES = {
  sex: "1",
  cp: "3", // 3 = Asymptomatic pada dataset notebook
  restecg: "0", // 0 = Normal
  exang: "1", // 1 = Ya
  slope: "1", // 1 = Flat
  ca: "1",
  thal: "3", // 3 = Reversible defect pada dataset notebook
  thalach: "142",
  trestbps: "138",
};

export const CLUSTERS = [
  { id: 1, x: 120, y: 130 },
  { id: 2, x: 205, y: 70 },
  { id: 3, x: 300, y: 122 },
  { id: 4, x: 410, y: 64 },
  { id: 5, x: 495, y: 132 },
  { id: 6, x: 560, y: 78 },
];

const THRESHOLD = Number(model.threshold ?? 0.5);

function softmax(values) {
  const maxValue = Math.max(...values);
  const exps = values.map((value) => Math.exp(value - maxValue));
  const total = exps.reduce((sum, value) => sum + value, 0);
  return exps.map((value) => value / total);
}

/**
 * Inferensi ANFIS Sugeno orde pertama.
 * Perhitungan mengikuti predict_anfis() pada notebook:
 * Gaussian MF -> product/log firing -> normalization ->
 * first-order Sugeno -> weighted average.
 */
export function predictAnfis(values) {
  const features = model.selected_features;
  const centers = model.model.centers;
  const sigma = model.model.sigma;
  const consequent = model.model.consequent;
  const scale = model.scaler.scale;
  const offset = model.scaler.offset;

  if (
    !Array.isArray(features) ||
    centers.length !== model.n_clusters ||
    sigma.length !== model.n_clusters ||
    consequent.length !== model.n_clusters
  ) {
    throw new Error("Struktur parameter model ANFIS tidak valid.");
  }

  // Susun input dengan urutan fitur yang sama persis seperti training.
  const rawInput = features.map((feature) => {
    const value = Number(values[feature]);
    if (!Number.isFinite(value)) {
      throw new Error(`Input ${feature} tidak valid.`);
    }
    return value;
  });

  // Replikasi MinMaxScaler sklearn: X_scaled = X * scale_ + min_
  const x = rawInput.map(
    (value, index) => value * scale[index] + offset[index],
  );

  // Layer 1–3: Gaussian membership dan normalized firing strength.
  const logFiring = centers.map((center, ruleIndex) => {
    let sum = 0;
    for (let j = 0; j < features.length; j += 1) {
      const z = (x[j] - center[j]) / sigma[ruleIndex][j];
      sum += z * z;
    }
    return -0.5 * sum;
  });

  const normalized = softmax(logFiring);
  const maxLog = Math.max(...logFiring);
  const relativeFiring = logFiring.map((value) => Math.exp(value - maxLog));

  // Layer 4: first-order Sugeno, f_i = p0 + p1*x1 + ... + p9*x9.
  const ruleOutputs = consequent.map((coefficients) => {
    let output = coefficients[0];
    for (let j = 0; j < x.length; j += 1) {
      output += coefficients[j + 1] * x[j];
    }
    return output;
  });

  // Layer 5: weighted average.
  const score = normalized.reduce(
    (sum, weight, index) => sum + weight * ruleOutputs[index],
    0,
  );

  const dominantIndex = normalized.indexOf(Math.max(...normalized));
  const dominantCluster = dominantIndex + 1;
  const mu = normalized[dominantIndex];
  const isClass1 = score >= THRESHOLD;

  // Gaussian marker memakai fitur thalach dan parameter rule dominan.
  const thalachIndex = features.indexOf("thalach");
  const normX = thalachIndex >= 0 ? x[thalachIndex] : 0;
  const gaussianMu =
    thalachIndex >= 0
      ? Math.exp(
          -((normX - centers[dominantIndex][thalachIndex]) ** 2) /
            (2 * sigma[dominantIndex][thalachIndex] ** 2),
        )
      : mu;

  // Membentuk enam kurva Gaussian berdasarkan parameter training aktual.
  const gaussianCurves = centers.map((center, index) => ({
    rule: index + 1,
    center: center[thalachIndex],
    sigma: sigma[index][thalachIndex],
    dominant: index === dominantIndex,
  }));

  const cluster = CLUSTERS[dominantIndex];
  const patientDot = {
    x: cluster.x + 15,
    y: cluster.y + 12,
    labelY: cluster.y + 34,
  };

  const markerX = 56 + normX * 519;
  const markerY = 195 - gaussianMu * 160;
  const marker = {
    x: markerX,
    dotY: markerY,
    textX: Math.min(markerX + 8, 500),
  };

  const rows = normalized.map((normalizedFiring, index) => ({
    rule: index + 1,
    relativeFiring: relativeFiring[index],
    normalizedFiring,
    ruleOutput: ruleOutputs[index],
    contribution: normalizedFiring * ruleOutputs[index],
    dominant: index === dominantIndex,
  }));

  // Proyeksi pusat cluster menggunakan dua fitur:
  // thalach sebagai sumbu X dan trestbps sebagai sumbu Y.
  const xFeature = "thalach";
  const yFeature = "trestbps";

  const xIndex = features.indexOf(xFeature);
  const yIndex = features.indexOf(yFeature);

  if (xIndex < 0 || yIndex < 0) {
    throw new Error("Fitur proyeksi cluster tidak ditemukan.");
  }

  // Membatasi koordinat visualisasi agar tetap berada
  // di dalam area SVG (0 sampai 1).
  const clamp01 = (value) => Math.min(1, Math.max(0, value));

  const toPlotX = (value) => 56 + clamp01(value) * 554;
  const toPlotY = (value) => 170 - clamp01(value) * 150;

  // Mengambil enam pusat cluster dari model ANFIS.
  const clusterProjection = {
    points: centers.map((center, index) => ({
      id: index + 1,
      x: toPlotX(center[xIndex]),
      y: toPlotY(center[yIndex]),
    })),

    // Posisi pasien berdasarkan input yang telah dinormalisasi.
    patient: {
      x: toPlotX(x[xIndex]),
      y: toPlotY(x[yIndex]),
    },

    xFeature,
    yFeature,
  };

  return {
    score,
    threshold: THRESHOLD,
    isClass1,
    classLabel: isClass1
      ? "Kelas 1 (Terindikasi penyakit jantung)"
      : "Kelas 0 (Tidak terindikasi penyakit jantung)",

    dominantCluster,
    dominantFiring: mu,
    clusterProjection,

    mu,
    gaussianMu,
    gaussianCurves,
    normX,
    patientDot,
    marker,
    rows,

    normalizedInputs: Object.fromEntries(
      features.map((feature, index) => [feature, x[index]]),
    ),
  };
}
