import time
from app.config import SESSION_DURATION
from app.storage.attendance_store import save_attendance

session_faces = set()
session_start = time.time()

def process_attendance(name):
    global session_start, session_faces

    session_faces.add(name)

    if time.time() - session_start >= SESSION_DURATION:
        for student in session_faces:
            save_attendance(student, "Present")
        session_faces.clear()
        session_start = time.time()