# scripts/train.py
import cv2
import os
import pickle
import numpy as np

data_dir = "dataset"
labels = {}
faces = []
ids = []
current_id = 0

for name in os.listdir(data_dir):
    labels[current_id] = name
    person_path = os.path.join(data_dir, name)
    for img in os.listdir(person_path):
        image = cv2.imread(os.path.join(person_path, img), 0)
        faces.append(image)
        ids.append(current_id)
    current_id += 1

model = cv2.face.LBPHFaceRecognizer_create()
model.train(faces, np.array(ids))
model.save("models/lbph_model.yml")

with open("models/labels.pkl", "wb") as f:
    pickle.dump(labels, f)

print("Training complete")