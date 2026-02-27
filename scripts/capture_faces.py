import cv2
import os
import time

# -------- CONFIG --------
DATASET_DIR = "dataset"
FACE_SIZE = (200, 200)
SAMPLES = 50
CAPTURE_DELAY = 0.3   # seconds between captures
BLUR_THRESHOLD = 100
# ------------------------

# Load face detector
face_cascade = cv2.CascadeClassifier(
    cv2.data.haarcascades + "haarcascade_frontalface_default.xml"
)

# Input user name / ID
person_name = input("Enter student name or ID: ").strip()
save_path = os.path.join(DATASET_DIR, person_name)
os.makedirs(save_path, exist_ok=True)

# Start camera
cam = cv2.VideoCapture(0)
count = 0
last_capture_time = time.time()

print("[INFO] Look at the camera and slowly move your head (left / right / up / down)")

while True:
    ret, frame = cam.read()
    if not ret:
        break

    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    faces = face_cascade.detectMultiScale(
        gray, scaleFactor=1.3, minNeighbors=5
    )

    # Capture only if exactly ONE face
    if len(faces) == 1:
        (x, y, w, h) = faces[0]
        face = gray[y:y+h, x:x+w]
        face = cv2.resize(face, FACE_SIZE)

        # Check blur
        if cv2.Laplacian(face, cv2.CV_64F).var() > BLUR_THRESHOLD:
            current_time = time.time()

            # Capture after delay
            if current_time - last_capture_time >= CAPTURE_DELAY:
                face = cv2.equalizeHist(face)
                img_path = os.path.join(save_path, f"{count}.jpg")
                cv2.imwrite(img_path, face)
                count += 1
                last_capture_time = current_time

        # Draw rectangle
        cv2.rectangle(frame, (x, y), (x+w, y+h), (0, 255, 0), 2)

    # UI text
    cv2.putText(
        frame,
        f"Samples: {count}/{SAMPLES}",
        (10, 30),
        cv2.FONT_HERSHEY_SIMPLEX,
        0.8,
        (0, 255, 0),
        2
    )

    cv2.imshow("Capture Faces", frame)

    if cv2.waitKey(1) & 0xFF == 27 or count >= SAMPLES:
        break

cam.release()
cv2.destroyAllWindows()

print(f"[DONE] {count} high-quality face samples saved in '{save_path}'")