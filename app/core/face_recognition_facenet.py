import torch
import numpy as np
from facenet_pytorch import InceptionResnetV1
import pickle
from scipy.spatial.distance import cosine

# Load FaceNet model
device = "cpu"
model = InceptionResnetV1(pretrained="vggface2").eval().to(device)

# Load stored embeddings
with open("models/embeddings.pkl", "rb") as f:
    known_embeddings = pickle.load(f)

THRESHOLD = 0.6

def recognize(face_img):
    face = torch.tensor(face_img).float()
    face = face.unsqueeze(0).unsqueeze(0)
    face = face.repeat(1, 3, 1, 1) / 255.0

    embedding = model(face).detach().numpy()[0]

    min_dist = 1.0
    identity = "UNKNOWN"

    for name, db_emb in known_embeddings.items():
        dist = cosine(embedding, db_emb)
        if dist < min_dist:
            min_dist = dist
            identity = name

    if min_dist < THRESHOLD:
        return identity, min_dist
    return "UNKNOWN", min_dist