import os
import subprocess
import time

CHROME_PATH = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
OUTPUT_DIR = r"d:\SIH26101 Pragati AI\Pragati AI\docs_screenshots"
os.makedirs(OUTPUT_DIR, exist_ok=True)

screenshots = [
    ("landing_desktop", "http://localhost:5173/", 1280, 800),
    ("dashboard_desktop", "http://localhost:5173/dashboard", 1280, 800),
    ("studio_desktop", "http://localhost:5173/studio", 1280, 800),
    ("quiz_desktop", "http://localhost:5173/quiz/nss-78-demo", 1280, 800),
    ("results_unlocked", "http://localhost:5173/results/res_demo", 1280, 800),
    ("supervisor_console", "http://localhost:5173/admin", 1280, 800),
    ("auth_portal", "http://localhost:5173/auth", 1280, 800),
    ("api_swagger_docs", "http://127.0.0.1:8000/docs", 1280, 900),
    # Responsive Tablet (768px)
    ("dashboard_tablet", "http://localhost:5173/dashboard", 768, 1024),
    ("quiz_tablet", "http://localhost:5173/quiz/nss-78-demo", 768, 1024),
    # Responsive Mobile (375px)
    ("landing_mobile", "http://localhost:5173/", 375, 812),
    ("dashboard_mobile", "http://localhost:5173/dashboard", 375, 812),
    ("studio_mobile", "http://localhost:5173/studio", 375, 812),
    ("quiz_mobile", "http://localhost:5173/quiz/nss-78-demo", 375, 812),
    ("results_mobile", "http://localhost:5173/results/res_demo", 375, 812),
]

for name, url, w, h in screenshots:
    out_file = os.path.join(OUTPUT_DIR, f"{name}.png")
    cmd = [
        CHROME_PATH,
        "--headless",
        "--disable-gpu",
        f"--window-size={w},{h}",
        "--hide-scrollbars",
        f"--screenshot={out_file}",
        url
    ]
    try:
        res = subprocess.run(cmd, capture_output=True, timeout=20)
        if os.path.exists(out_file) and os.path.getsize(out_file) > 0:
            print(f"Captured {name}: {w}x{h} ({os.path.getsize(out_file)} bytes)")
        else:
            print(f"Failed {name}")
    except Exception as e:
        print(f"Error {name}: {e}")
