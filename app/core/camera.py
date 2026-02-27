import cv2
from app.config import CAMERA_INDEX

def get_camera():
    cam = cv2.VideoCapture(CAMERA_INDEX, cv2.CAP_DSHOW)
    if not cam.isOpened():
        raise RuntimeError("Camera not accessible")
    return cam