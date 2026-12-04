
# CardioFuzzy – Heart Disease Classification Using ANFIS

A web-based heart disease classification prototype using **Subtractive Clustering** and **Adaptive Neuro-Fuzzy Inference System (ANFIS)**, developed with React and Vite.

## Overview

**CardioFuzzy** is an academic project designed to classify heart disease based on clinical patient parameters using a hybrid soft computing approach.

The system combines Subtractive Clustering to determine cluster centers and generate initial fuzzy rules, Gaussian membership functions to represent fuzzy input values, and ANFIS with a first-order Sugeno inference system to produce the final classification output.

The application provides an interactive interface where users can enter patient clinical data and view the classification process, including clustering results, Gaussian membership functions, ANFIS inference, and the final prediction.

## Methods

The classification process consists of the following stages:

1. **Input Data** – Accepts nine clinical features from the Cleveland Heart Disease dataset.
2. **Subtractive Clustering** – Determines six cluster centers to establish the initial fuzzy rules.
3. **Gaussian Membership Functions** – Calculates the degree of membership for each input feature.
4. **ANFIS Inference** – Processes fuzzy rules through the five-layer ANFIS architecture using the first-order Sugeno model.
5. **Final Classification** – Produces a classification score and determines the predicted class using a threshold of 0.50.

## Input Features

The application uses nine clinical features:

| Feature | Description |
|---|---|
| `thal` | Thalassemia test result |
| `exang` | Exercise-induced angina |
| `sex` | Patient gender |
| `slope` | Peak exercise ST segment slope |
| `restecg` | Resting electrocardiographic results |
| `ca` | Number of major vessels |
| `cp` | Chest pain type |
| `thalach` | Maximum heart rate achieved |
| `trestbps` | Resting blood pressure |

## Technology Stack

- **React** – User interface development.
- **Vite** – Frontend development and build tool.
- **JavaScript** – Application logic and model inference.
- **Tailwind CSS** – Interface styling.
- **Python** – Model training and parameter extraction.
- **ANFIS** – Neuro-fuzzy classification algorithm.
- **Subtractive Clustering** – Initial cluster and fuzzy rule generation.

## Project Structure

```text
CardioFuzzy/
│
├── notebook/
│   └── export_model_json.py
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   │   └── anfis_model.json
│   ├── utils/
│   │   └── predict.js
│   ├── App.jsx
│   ├── App.css
│   └── index.css
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

Follow these steps to run CardioFuzzy locally.

### 1. Clone the Repository

```bash
git clone https://github.com/anggitakirana/cardiofuzzy-anfis.git
```

### 2. Navigate to the Project Directory

```bash
cd cardiofuzzy-anfis
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run the Development Server

```bash
npm run dev
```

### 5. Open the Application

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

## Production Build

To create a production-ready build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Model Integration

The trained ANFIS parameters are exported from the Python training notebook into a JSON file named `anfis_model.json`.

The exported model contains the parameters required by the React application, including:

- Selected input features.
- Feature scaling parameters.
- Subtractive Clustering centers.
- Gaussian membership parameters.
- Sugeno consequent parameters.
- Classification threshold.

The JSON file is stored in:

```text
src/data/anfis_model.json
```

The React application loads these parameters to perform the prediction process without retraining the model in the browser.

## Classification Output

The model produces a Sugeno output score, which is compared against a classification threshold of **0.50**.

| Output Score | Classification |
|---|---|
| Output ≥ 0.50 | Class 1 – Heart Disease Indicated |
| Output < 0.50 | Class 0 – No Heart Disease Indicated |

**Note:** The Sugeno output is a model score and should not automatically be interpreted as a calibrated probability.

## Dataset and References

- [Heart Disease Classification Using ANFIS – Kaggle Notebook](https://www.kaggle.com/code/aileenkiranip/heart-disease-classification-anfis)
- [Cleveland Heart Disease Dataset](https://www.kaggle.com/datasets/ritwikb3/heart-disease-cleveland)

## Disclaimer

CardioFuzzy is an academic prototype developed for educational and research purposes in Soft Computing. It is not intended to replace professional medical examinations, clinical judgment, or diagnosis by qualified healthcare professionals.

---

**Developed as an academic project in Soft Computing.**
