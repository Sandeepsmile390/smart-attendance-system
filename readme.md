# Smart Attendance System Using Face Recognition

## Project Overview
The **Smart Attendance System** is an AI-powered solution that automates attendance marking using **face recognition**.  
It eliminates manual roll calls, prevents proxy attendance, and provides a secure, scalable, and real-time attendance mechanism.

This project is developed as a **prototype** aligned with our proposed system design (dual-mode attendance with anti-spoofing).

---
## Objectives
- Automate attendance using face recognition
- Prevent proxy and fake attendance
- Reduce manual effort and errors
- Provide session-based, transparent attendance records
- Demonstrate a scalable and secure system design

---
## Key Features
- Real-time face detection using OpenCV
- Face recognition using **LBPH algorithm**
- Session-based attendance marking
- Anti-spoofing using motion-based liveness detection
- Automatic attendance logging with timestamps
- Modular and scalable project architecture
- Demo-friendly and exam-ready implementation

---
## Project Structure
smart-attendance/
│
├── app/
│ ├── config.py
│ ├── api/
│ ├── core/
│ ├── services/
│ └── storage/
│
├── data/
│ └── attendance.csv
│
├── dataset/
│ └── <student_folders>
│
├── models/
│ ├── lbph_model.yml
│ └── labels.pkl
│
├── scripts/
│ ├── capture_faces.py
│ └── train.py
│
├── main.py
├── requirements.txt
└── README.md


---
## Technology Stack
- **Programming Language:** Python
- **Computer Vision:** OpenCV
- **Face Recognition:** LBPH (Local Binary Pattern Histogram)
- **Data Storage:** CSV (Prototype)
- **Environment:** Virtual Environment (.venv)

---
## Installation & Setup

### 1 Create Virtual Environment
```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt

▶ How to Run the Project
Step 1: Capture Face Data
python scripts/capture_faces.py
Enter student name

Camera captures multiple face samples

Step 2: Train Face Recognition Model
python scripts/train.py

This generates:
models/lbph_model.yml
models/labels.pkl

Step 3: Run Attendance System
python main.py

Camera starts
Face is detected and recognized

Attendance is marked after session duration
Data saved in data/attendance.csv
Press ESC to stop the system.

    Demo Mode 
For demonstration purposes, session duration is reduced.

In app/config.py:
SESSION_DURATION = 10  # seconds (demo)

In real deployment, it can be set to full class duration.

📂 Attendance Output Format
Name,Status,Timestamp
Sandeep,Present,2026-02-23 21:15:30.123456


---
Before submission:
- ❌ Remove `.venv`
- ❌ Remove `__pycache__`
- ✔ Keep only source code + README
---