import cv2
import pickle
from app.config import LBPH_THRESHOLD

model = cv2.face.LBPHFaceRecognizer_create()
model.read("models/lbph_model.yml")

with open("models/labels.pkl", "rb") as f:
    labels = pickle.load(f)

def recognize(face_img):
    label_id, confidence = model.predict(face_img)

    # Known face
    if confidence < LBPH_THRESHOLD:
        return labels[label_id], confidence

    # Unknown face
    return "UNKNOWN", confidence