import subprocess
import os
import time

chrome = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
screenshot_dir = os.path.abspath('docs_screenshots')
os.makedirs(screenshot_dir, exist_ok=True)

routes = [
    ('landing_desktop.png', 'http://localhost:5173/', '1280,850'),
    ('auth_portal.png', 'http://localhost:5173/auth', '1280,850'),
    ('dashboard_desktop.png', 'http://localhost:5173/dashboard', '1280,850'),
    ('studio_desktop.png', 'http://localhost:5173/studio', '1280,850'),
    ('pdf_generator_desktop.png', 'http://localhost:5173/pdf-generator', '1280,850'),
    ('quiz_desktop.png', 'http://localhost:5173/quiz/nss-78-demo', '1280,850'),
    ('results_unlocked.png', 'http://localhost:5173/results/res_demo', '1280,850'),
    ('courses_catalog.png', 'http://localhost:5173/courses', '1280,850'),
    ('supervisor_console.png', 'http://localhost:5173/admin', '1280,850'),
    ('api_swagger_live.png', 'http://127.0.0.1:8000/docs', '1280,850'),
    # Mobile responsive captures
    ('landing_mobile.png', 'http://localhost:5173/', '375,812'),
    ('dashboard_mobile.png', 'http://localhost:5173/dashboard', '375,812'),
    ('studio_mobile.png', 'http://localhost:5173/studio', '375,812'),
    ('pdf_generator_mobile.png', 'http://localhost:5173/pdf-generator', '375,812'),
    ('quiz_mobile.png', 'http://localhost:5173/quiz/nss-78-demo', '375,812'),
    ('results_mobile.png', 'http://localhost:5173/results/res_demo', '375,812'),
    # Tablet responsive captures
    ('dashboard_tablet.png', 'http://localhost:5173/dashboard', '768,1024'),
    ('quiz_tablet.png', 'http://localhost:5173/quiz/nss-78-demo', '768,1024'),
]

print(f"Starting fresh screenshot capture of {len(routes)} views from live app...")

for filename, url, size in routes:
    out_path = os.path.join(screenshot_dir, filename)
    cmd = [
        chrome,
        '--headless',
        '--disable-gpu',
        '--run-all-compositor-stages-before-draw',
        '--virtual-time-budget=3500',
        f'--window-size={size}',
        f'--screenshot={out_path}',
        url
    ]
    subprocess.run(cmd, capture_output=True, text=True)
    if os.path.exists(out_path):
        print(f"  [CAPTURED] {filename} -> {os.path.getsize(out_path)} bytes (Size: {size})")
    else:
        print(f"  [FAILED] {filename}")

print("All screenshots refreshed successfully!")
