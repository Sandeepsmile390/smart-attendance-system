import os
import cv2
import pickle
import torch
import numpy as np
from facenet_pytorch import InceptionResnetV1

model = InceptionResnetV1(pretrained="vggface2").eval()

dataset_path = "dataset"
embeddings = {}

for person in os.listdir(dataset_path):
    person_path = os.path.join(dataset_path, person)
    person_embeddings = []

    for img_name in os.listdir(person_path):
        img_path = os.path.join(person_path, img_name)
        img = cv2.imread(img_path)
        img = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
        img = cv2.resize(img, (160, 160))

        face = torch.tensor(img).permute(2, 0, 1).unsqueeze(0).float() / 255.0
        emb = model(face).detach().numpy()[0]
        person_embeddings.append(emb)

    embeddings[person] = np.mean(person_embeddings, axis=0)

with open("models/embeddings.pkl", "wb") as f:
    pickle.dump(embeddings, f)

print("✅ FaceNet embeddings saved")