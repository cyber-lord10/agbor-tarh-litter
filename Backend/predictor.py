import joblib

# Load the model and label encoder
model = joblib.load("model/model.pkl")
label_encoder = joblib.load("model/label_encoder.pkl")
