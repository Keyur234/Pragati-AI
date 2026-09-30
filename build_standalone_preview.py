import os
import base64
import json
import re

def build():
    # 1. Load all PNG screenshots in docs_screenshots/ as Base64 strings
    assets = {}
    screenshot_dir = 'docs_screenshots'
    for fname in os.listdir(screenshot_dir):
        if fname.endswith('.png'):
            key = fname[:-4] # strip .png
            path = os.path.join(screenshot_dir, fname)
            with open(path, 'rb') as f:
                b64 = base64.b64encode(f.read()).decode('ascii')
                assets[key] = f"data:image/png;base64,{b64}"
    
    print(f"Loaded {len(assets)} screenshot assets.")

    # 2. Read template preview_all_pages.html
    with open('preview_all_pages.html', 'r', encoding='utf-8') as f:
        html = f.read()

    # Asset mapping for each page
    asset_map_js = """
    const ASSETS = """ + json.dumps(assets, indent=2) + """;

    const ASSET_MAP = {
      1: { desktop: ASSETS['landing_desktop'], mobile: ASSETS['landing_mobile'] },
      2: { desktop: ASSETS['auth_portal'] },
      3: { desktop: ASSETS['dashboard_desktop'], tablet: ASSETS['dashboard_tablet'], mobile: ASSETS['dashboard_mobile'] },
      4: { desktop: ASSETS['studio_desktop'], mobile: ASSETS['studio_mobile'] },
      5: { desktop: ASSETS['pdf_generator_desktop'], mobile: ASSETS['pdf_generator_mobile'] },
      6: { desktop: ASSETS['quiz_desktop'], tablet: ASSETS['quiz_tablet'], mobile: ASSETS['quiz_mobile'] },
      7: { unlocked: ASSETS['results_unlocked'], locked: ASSETS['results_locked'], mobile: ASSETS['results_mobile'] },
      8: { desktop: ASSETS['courses_catalog'] },
      9: { desktop: ASSETS['supervisor_console'] },
      10: { desktop: ASSETS['api_swagger_docs'] }
    };
"""

    # 3. Clean up switchDevice calls in HTML to switchDevice(pageNum, 'mode')
    # e.g. switchDevice(1, 'desktop', 'docs_screenshots/landing_desktop.png') -> switchDevice(1, 'desktop')
    html = re.sub(
        r"switchDevice\((\d+),\s*'([^']+)',\s*'[^']+'\)",
        r"switchDevice(\1, '\2')",
        html
    )

    # Clean up Page 7 buttons specifically:
    # switchDevice(7, 'desktop') for unlocked and locked
    # Let's replace:
    html = html.replace("switchDevice(7, 'desktop')", "switchDevice(7, 'unlocked')")
    html = html.replace("onclick=\"switchDevice(7, 'unlocked')\">🔒 Remediation Locked", "onclick=\"switchDevice(7, 'locked')\">🔒 Remediation Locked")

    # 4. Clean up openModal calls in HTML
    # openModal('docs_screenshots/...', 'Caption') -> openModal(X, 'Caption')
    for p in range(1, 11):
        # find openModal('docs_screenshots/...', for each page
        pattern = rf"openModal\('docs_screenshots/[^']+',\s*('[^']+')\)"
        # We can also do a general regex replacement:
    html = re.sub(
        r"openModal\('docs_screenshots/[^']+',\s*('[^']+')\)",
        r"openModal(this, \1)",
        html
    )

    # 5. Set initial src on all img-1 through img-10 tags with actual Base64
    initial_img_keys = {
        1: 'landing_desktop',
        2: 'auth_portal',
        3: 'dashboard_desktop',
        4: 'studio_desktop',
        5: 'pdf_generator_desktop',
        6: 'quiz_desktop',
        7: 'results_unlocked',
        8: 'courses_catalog',
        9: 'supervisor_console',
        10: 'api_swagger_docs'
    }

    for p, key in initial_img_keys.items():
        b64_src = assets[key]
        # Replace src="docs_screenshots/..." in img-p
        html = re.sub(
            rf'<img\s+src="docs_screenshots/[^"]+"\s+id="img-{p}"',
            f'<img src="{b64_src}" id="img-{p}"',
            html
        )

    # Check for any remaining docs_screenshots/ references
    remaining = re.findall(r'docs_screenshots/[a-zA-Z0-9_\-\.]+', html)
    print(f"Remaining relative docs_screenshots references: {len(remaining)}")
    if remaining:
        for r in remaining:
            print(f"  Unresolved: {r}")

    # 6. Update JavaScript switchDevice and openModal implementation
    old_script_start = "// State\n    let currentMode = 'tabbed';"
    new_script_start = asset_map_js + """
    // State
    let currentMode = 'tabbed';"""

    if old_script_start in html:
        html = html.replace(old_script_start, new_script_start)
    else:
        # fallback replace
        html = html.replace("let currentMode = 'tabbed';", asset_map_js + "\n    let currentMode = 'tabbed';")

    # Replace switchDevice function
    old_switch = """    // Switch Device Viewport
    function switchDevice(pageNum, device, imgSrc) {
      const frame = document.getElementById(`frame-${pageNum}`);
      const img = document.getElementById(`img-${pageNum}`);
      
      // Reset frame classes
      frame.className = 'browser-frame ' + (device !== 'desktop' ? device : '');
      
      // Update image source if provided
      if (imgSrc) {
        img.src = imgSrc;
      }

      // Update button active state
      const section = document.getElementById(`page-section-${pageNum}`);
      const btns = section.querySelectorAll('.device-btn');
      btns.forEach(b => {
        const isThis = b.getAttribute('onclick').includes(`'${device}'`);
        b.classList.toggle('active', isThis);
      });
    }"""

    new_switch = """    // Switch Device Viewport
    function switchDevice(pageNum, device) {
      const frame = document.getElementById(`frame-${pageNum}`);
      const img = document.getElementById(`img-${pageNum}`);
      
      // Reset frame classes
      frame.className = 'browser-frame ' + (device !== 'desktop' && device !== 'unlocked' && device !== 'locked' ? device : '');
      
      // Update image source from embedded ASSET_MAP
      if (ASSET_MAP[pageNum] && ASSET_MAP[pageNum][device]) {
        img.src = ASSET_MAP[pageNum][device];
      }

      // Update button active state
      const section = document.getElementById(`page-section-${pageNum}`);
      const btns = section.querySelectorAll('.device-btn');
      btns.forEach(b => {
        const isThis = b.getAttribute('onclick').includes(`'${device}'`);
        b.classList.toggle('active', isThis);
      });
    }"""

    html = html.replace(old_switch, new_switch)

    # Replace openModal function
    old_modal = """    // Modal Operations
    function openModal(imgSrc, caption) {
      const modal = document.getElementById('modal-overlay');
      const modalImg = document.getElementById('modal-img');
      const modalCap = document.getElementById('modal-caption');
      
      modalImg.src = imgSrc;
      modalCap.textContent = caption;
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }"""

    new_modal = """    // Modal Operations
    function openModal(trigger, caption) {
      const modal = document.getElementById('modal-overlay');
      const modalImg = document.getElementById('modal-img');
      const modalCap = document.getElementById('modal-caption');
      
      if (typeof trigger === 'string') {
        modalImg.src = trigger;
      } else if (trigger && trigger.querySelector) {
        const img = trigger.querySelector('img');
        modalImg.src = img ? img.src : '';
      } else if (typeof trigger === 'number') {
        const img = document.getElementById('img-' + trigger);
        modalImg.src = img ? img.src : '';
      }
      modalCap.textContent = caption || '';
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }"""

    html = html.replace(old_modal, new_modal)

    # 7. Add a clear standalone indicator badge in the header
    header_badge = """<span class="badge-tag badge-gov">MoSPI • Karmayogi</span>
            <span class="badge-tag" style="background: rgba(34, 197, 94, 0.2); color: #4ade80; border: 1px solid rgba(34, 197, 94, 0.4);">
              ✓ 100% Offline Standalone File
            </span>"""
    html = html.replace('<span class="badge-tag badge-gov">MoSPI • Karmayogi</span>', header_badge)

    # 8. Update the live button to clarify requirements
    html = html.replace(
        """<a href="http://localhost:5173" target="_blank" class="btn-launch">
          🚀 Open Live App (5173)
        </a>""",
        """<a href="http://localhost:5173" target="_blank" class="btn-launch" title="Connects to local dev server when running">
          🚀 Open Live Code (localhost:5173)
        </a>"""
    )

    # 9. Update the iframe alert in Live Mode
    html = html.replace(
        """ℹ️ <strong>Live Preview Mode:</strong> Rendering local React development server. Ensure <code>npm run dev</code> is running in your terminal.""",
        """ℹ️ <strong>Live Interactive Mode:</strong> Connects to your local React dev server (<code>npm run dev</code>). If viewing standalone on another laptop without a running server, use the <strong>📑 Single Page Tabs</strong> or <strong>📜 All Pages Feed</strong> above to view all 10 verified application screens, mobile views, and technical architecture specs!"""
    )

    # Write output to preview_all_pages.html
    with open('preview_all_pages.html', 'w', encoding='utf-8') as f:
        f.write(html)
    print(f"Wrote updated preview_all_pages.html ({len(html)} bytes / {len(html)/(1024*1024):.2f} MB)")

    # Also write a copy as preview_standalone.html
    with open('preview_standalone.html', 'w', encoding='utf-8') as f:
        f.write(html)
    print(f"Wrote copy preview_standalone.html ({len(html)} bytes / {len(html)/(1024*1024):.2f} MB)")

if __name__ == '__main__':
    build()
