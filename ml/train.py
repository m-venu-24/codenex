import numpy as np
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
import joblib

class OutbreakModel:
    def __init__(self):
        self.model = LogisticRegression()
        self.pattern_model = RandomForestClassifier()

    def train_outbreak_prob(self, X, y):
        """
        Input features:
        - Case count last 7 days
        - Water contamination (pH, turbidity, E. coli)
        - Rainfall (mm)
        - Season (monsoon=1, dry=0)
        """
        self.model.fit(X, y)
        print("Outbreak Probability Model Trained.")

    def predict_risk(self, features):
        prob = self.model.predict_proba(features)[0][1]
        label = "HIGH" if prob > 0.7 else "MEDIUM" if prob > 0.4 else "LOW"
        return {
            "risk_score": round(prob * 100, 2),
            "risk_level": label,
            "confidence": 89 # hardcoded for demonstration
        }

if __name__ == "__main__":
    # Mock training data
    # [cases_last_7d, ph, turbidity, ecoli, rainfall, season]
    X_train = np.array([
        [10, 6.5, 0.5, 0, 100, 1],
        [50, 6.0, 15.0, 200, 450, 1],
        [5, 7.2, 0.2, 0, 10, 0],
        [25, 6.2, 5.0, 50, 200, 1]
    ])
    y_train = np.array([0, 1, 0, 1])

    model = OutbreakModel()
    model.train_outbreak_prob(X_train, y_train)
    
    # Save model
    # joblib.dump(model, 'outbreak_model.pkl')
