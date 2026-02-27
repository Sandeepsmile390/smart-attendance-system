import cv2
import requests
from datetime import datetime

from app.core.camera import get_camera
from app.core.face_detection import detect_faces
from app.core.face_recognition_facenet import recognize
from app.core.anti_spoof import is_live
from app.config import FACE_SIZE

# ================= CONFIG =================

NODE_API_URL = "http://localhost:5000/api/attendance/mark"

# JWT not mandatory for demo
JWT_TOKEN = None  # "your_jwt_token_here" if enabled later

# Local cache to avoid duplicate API calls
marked_today = set()

# ================= ATTENDANCE API =================

def mark_attendance(student_id, name, status="Present"):
    today = datetime.now().strftime("%Y-%m-%d")
    unique_key = f"{student_id}_{today}"

    if unique_key in marked_today:
        return

    payload = {
        "studentId": student_id,
        "name": name,          # ✅ REQUIRED
        "status": status
    }

    headers = {"Content-Type": "application/json"}
    if JWT_TOKEN:
        headers["Authorization"] = f"Bearer {JWT_TOKEN}"

    try:
        res = requests.post(NODE_API_URL, json=payload, headers=headers)
        if res.status_code in (200, 201):
            marked_today.add(unique_key)
            print(f"[ATTENDANCE] Marked: {name}")
        else:
            print("[ATTENDANCE ERROR]", res.text)
    except Exception as e:
        print("[ERROR] Backend not reachable:", e)
        
    today = datetime.now().strftime("%Y-%m-%d")
    unique_key = f"{student_id}_{today}"

    # 🔒 Extra safety: prevent duplicate calls from same run
    if unique_key in marked_today:
        return

    payload = {
        "studentId": student_id,
        "name": name,
        "status": status
    }

    headers = {"Content-Type": "application/json"}
    if JWT_TOKEN:
        headers["Authorization"] = f"Bearer {JWT_TOKEN}"

    try:
        res = requests.post(NODE_API_URL, json=payload, headers=headers, timeout=2)

        if res.status_code in (200, 201):
            marked_today.add(unique_key)
            print(f"[ATTENDANCE MARKED] {name}")
        else:
            print("[ATTENDANCE ERROR]", res.text)

    except Exception as e:
        print("[ERROR] Backend not reachable:", e)

# ================= CAMERA LOOP =================

cam = get_camera()
frame_buffer = []

print("✅ Smart Attendance System Running (Press ESC to exit)")

while True:
    ret, frame = cam.read()
    if not ret or frame is None:
        continue

    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    faces = detect_faces(gray)

    for (x, y, w, h) in faces:
        face = gray[y:y + h, x:x + w]
        face = cv2.resize(face, FACE_SIZE)

        # Maintain frame buffer for liveness detection
        frame_buffer.append(face)
        frame_buffer = frame_buffer[-5:]

        if is_live(frame_buffer):
            name, confidence = recognize(face)

            if name != "UNKNOWN":
                mark_attendance(student_id=name, name=name)
                label = f"{name}"
                color = (0, 255, 0)
            else:
                label = "UNKNOWN"
                color = (0, 0, 255)

            cv2.putText(
                frame,
                label,
                (x, y - 10),
                cv2.FONT_HERSHEY_SIMPLEX,
                0.9,
                color,
                2
            )

        cv2.rectangle(frame, (x, y), (x + w, y + h), (255, 0, 0), 2)

    cv2.imshow("Smart Attendance", frame)

    if cv2.waitKey(1) & 0xFF == 27:
        break

cam.release()
cv2.destroyAllWindows()