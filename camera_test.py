import cv2

for index in range(5):
    print(f"\nTesting camera index {index}")
    cam = cv2.VideoCapture(index, cv2.CAP_DSHOW)

    if not cam.isOpened():
        print("❌ Not available")
        continue

    ret, frame = cam.read()

    if not ret or frame is None:
        print("❌ Cannot read frame")
        cam.release()
        continue

    print("✅ Camera works!")

    cv2.imshow(f"Camera {index}", frame)
    cv2.waitKey(4000)   # show for 4 seconds
    cv2.destroyAllWindows()
    cam.release()