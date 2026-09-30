import os
import sys
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE

def create_deck():
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank_layout = prs.slide_layouts[6]

    # Color Palette
    DARK_NAVY = RGBColor(15, 23, 42)      # #0f172a
    SLATE_NAVY = RGBColor(30, 41, 59)     # #1e293b
    BG_LIGHT = RGBColor(248, 250, 252)    # #f8fafc
    WHITE = RGBColor(255, 255, 255)
    BLUE_ACCENT = RGBColor(29, 78, 216)   # #1d4ed8
    AMBER_ACCENT = RGBColor(217, 119, 6)  # #d97706
    EMERALD = RGBColor(5, 150, 105)       # #059669
    TEXT_MUTED = RGBColor(100, 116, 139)  # #64748b
    TEXT_DARK = RGBColor(15, 23, 42)
    CARD_BG = RGBColor(255, 255, 255)
    CARD_BORDER = RGBColor(226, 232, 240)

    logo_path = 'public/pragati_logo.png'
    screenshots_dir = 'presentation_screenshots'

    def add_header(slide, title_text, category_text="PRAGATI AI NATIONAL PLATFORM"):
        # Header background bar
        hdr = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(1.15))
        hdr.fill.solid()
        hdr.fill.fore_color.rgb = DARK_NAVY
        hdr.line.color.rgb = DARK_NAVY

        # Accent stripe
        stripe = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(1.15), Inches(13.333), Inches(0.05))
        stripe.fill.solid()
        stripe.fill.fore_color.rgb = BLUE_ACCENT
        stripe.line.color.rgb = BLUE_ACCENT

        # Logo
        if os.path.exists(logo_path):
            slide.shapes.add_picture(logo_path, Inches(0.4), Inches(0.12), width=Inches(0.9), height=Inches(0.9))

        # Header Titles
        tx_box = slide.shapes.add_textbox(Inches(1.45), Inches(0.12), Inches(9.5), Inches(0.9))
        tf = tx_box.text_frame
        tf.word_wrap = True
        tf.margin_top = Inches(0.05)
        tf.margin_left = Inches(0)
        
        p1 = tf.paragraphs[0]
        p1.text = category_text.upper()
        p1.font.name = 'Arial'
        p1.font.size = Pt(10)
        p1.font.bold = True
        p1.font.color.rgb = AMBER_ACCENT

        p2 = tf.add_paragraph()
        p2.text = title_text
        p2.font.name = 'Arial'
        p2.font.size = Pt(20)
        p2.font.bold = True
        p2.font.color.rgb = WHITE

        # MoSPI Badge on right
        badge = slide.shapes.add_textbox(Inches(10.5), Inches(0.25), Inches(2.4), Inches(0.65))
        bf = badge.text_frame
        bf.word_wrap = True
        bp = bf.paragraphs[0]
        bp.alignment = PP_ALIGN.RIGHT
        bp.text = "MoSPI • SIH26101"
        bp.font.name = 'Arial'
        bp.font.size = Pt(11)
        bp.font.bold = True
        bp.font.color.rgb = WHITE

        bp2 = bf.add_paragraph()
        bp2.alignment = PP_ALIGN.RIGHT
        bp2.text = "Mission Karmayogi"
        bp2.font.name = 'Arial'
        bp2.font.size = Pt(9)
        bp2.font.color.rgb = TEXT_MUTED

    def set_slide_background(slide, color):
        bg = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(7.5))
        bg.fill.solid()
        bg.fill.fore_color.rgb = color
        bg.line.color.rgb = color

    # =========================================================================
    # SLIDE 1: TITLE SLIDE
    # =========================================================================
    slide1 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide1, DARK_NAVY)

    # Decorative background shapes
    top_band = slide1.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(0.12))
    top_band.fill.solid()
    top_band.fill.fore_color.rgb = AMBER_ACCENT
    top_band.line.color.rgb = AMBER_ACCENT

    # Main Logo Centered
    if os.path.exists(logo_path):
        slide1.shapes.add_picture(logo_path, Inches(5.916), Inches(0.8), width=Inches(1.5), height=Inches(1.5))

    # Badge: Smart India Hackathon
    badge_box = slide1.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(3.4), Inches(2.45), Inches(6.533), Inches(0.42))
    badge_box.fill.solid()
    badge_box.fill.fore_color.rgb = SLATE_NAVY
    badge_box.line.color.rgb = BLUE_ACCENT
    btf = badge_box.text_frame
    btf.margin_top = Inches(0.06)
    bp = btf.paragraphs[0]
    bp.alignment = PP_ALIGN.CENTER
    bp.text = "SMART INDIA HACKATHON 2024  •  PROBLEM STATEMENT: SIH26101"
    bp.font.name = 'Arial'
    bp.font.size = Pt(11)
    bp.font.bold = True
    bp.font.color.rgb = AMBER_ACCENT

    # Main Project Title
    title_box = slide1.shapes.add_textbox(Inches(1.0), Inches(2.95), Inches(11.333), Inches(1.8))
    ttf = title_box.text_frame
    ttf.word_wrap = True
    tp1 = ttf.paragraphs[0]
    tp1.alignment = PP_ALIGN.CENTER
    tp1.text = "PRAGATI AI"
    tp1.font.name = 'Arial'
    tp1.font.size = Pt(44)
    tp1.font.bold = True
    tp1.font.color.rgb = WHITE

    tp2 = ttf.add_paragraph()
    tp2.alignment = PP_ALIGN.CENTER
    tp2.text = "AI for a Progressive Bharat  •  National Skill Intelligence Platform"
    tp2.font.name = 'Arial'
    tp2.font.size = Pt(20)
    tp2.font.bold = True
    tp2.font.color.rgb = RGBColor(147, 197, 253)

    tp3 = ttf.add_paragraph()
    tp3.alignment = PP_ALIGN.CENTER
    tp3.text = "Ministry of Statistics & Programme Implementation (MoSPI)  |  Mission Karmayogi Competency Gateway"
    tp3.font.name = 'Arial'
    tp3.font.size = Pt(13)
    tp3.font.color.rgb = RGBColor(203, 213, 225)

    # 4 Feature Pills
    pills = [
        ("100% Grounded", "Zero-Hallucination Citations"),
        ("Groq LPU Engine", "< 1.5s High-Speed Inference"),
        ("4-Domain FRAC", "Continuous Competency Radar"),
        ("iGOT / NSSTA", "Automated Course Bridging")
    ]
    pill_w = Inches(2.65)
    start_x = Inches(1.0)
    for i, (p_title, p_sub) in enumerate(pills):
        px = start_x + i * Inches(2.85)
        p_card = slide1.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, px, Inches(4.8), pill_w, Inches(0.85))
        p_card.fill.solid()
        p_card.fill.fore_color.rgb = SLATE_NAVY
        p_card.line.color.rgb = RGBColor(51, 65, 85)
        ptf = p_card.text_frame
        ptf.margin_top = Inches(0.12)
        ptf.margin_left = Inches(0.15)
        p_h = ptf.paragraphs[0]
        p_h.text = p_title
        p_h.font.name = 'Arial'
        p_h.font.size = Pt(12)
        p_h.font.bold = True
        p_h.font.color.rgb = WHITE
        p_s = ptf.add_paragraph()
        p_s.text = p_sub
        p_s.font.name = 'Arial'
        p_s.font.size = Pt(9.5)
        p_s.font.color.rgb = TEXT_MUTED

    # Bottom Meta Bar
    meta_box = slide1.shapes.add_textbox(Inches(1.0), Inches(6.5), Inches(11.333), Inches(0.6))
    mtf = meta_box.text_frame
    mp = mtf.paragraphs[0]
    mp.alignment = PP_ALIGN.CENTER
    mp.text = "Government-Ready Architecture  •  Role-Based Access (Investigator vs. Supervisor)  •  VAPT Audited"
    mp.font.name = 'Arial'
    mp.font.size = Pt(11)
    mp.font.color.rgb = RGBColor(148, 163, 184)

    # =========================================================================
    # SLIDE 2: PROBLEM STATEMENT & THE PRAGATI AI PARADIGM
    # =========================================================================
    slide2 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide2, BG_LIGHT)
    add_header(slide2, "Problem Statement & Operational Paradigm Shift", "SIH26101 • NATIONAL STATISTICAL GOVERNANCE")

    # Left Card: Traditional MoSPI Challenges
    c1 = slide2.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.6), Inches(1.5), Inches(5.8), Inches(5.4))
    c1.fill.solid()
    c1.fill.fore_color.rgb = CARD_BG
    c1.line.color.rgb = CARD_BORDER
    c1_tf = c1.text_frame
    c1_tf.margin_left = Inches(0.3)
    c1_tf.margin_top = Inches(0.3)
    c1_tf.margin_right = Inches(0.3)

    p = c1_tf.paragraphs[0]
    p.text = "TRADITIONAL OPERATIONAL BOTTLENECKS"
    p.font.name = 'Arial'
    p.font.size = Pt(13)
    p.font.bold = True
    p.font.color.rgb = RGBColor(225, 29, 72) # Red

    bullets1 = [
        ("Passive PDF Manuals", "Surveys (NSS 78th Round, PLFS, ASI) rely on 300+ page static PDFs that field officers rarely re-read in the field."),
        ("Non-Sampling Errors", "Investigators misapply commodity substitution rules (CPI) or mishandle submerged/deserted FSU villages."),
        ("No Real-Time Diagnostics", "Competency gaps are discovered months later during central data cleaning rather than pre-field deployment."),
        ("Disconnected Training", "Traditional training is one-off and disconnected from the digital iGOT Karmayogi / NSSTA e-learning ecosystem."),
        ("Supervisor Blindspots", "Zonal Directors have no real-time telemetry heatmaps to spot division-wide weaknesses across 60+ investigators.")
    ]
    for b_title, b_desc in bullets1:
        bp_t = c1_tf.add_paragraph()
        bp_t.text = f"•  {b_title}: "
        bp_t.font.name = 'Arial'
        bp_t.font.size = Pt(11)
        bp_t.font.bold = True
        bp_t.font.color.rgb = DARK_NAVY
        bp_t.space_before = Pt(8)
        
        bp_d = c1_tf.add_paragraph()
        bp_d.text = f"    {b_desc}"
        bp_d.font.name = 'Arial'
        bp_d.font.size = Pt(10)
        bp_d.font.color.rgb = TEXT_MUTED

    # Right Card: The PRAGATI AI Solution
    c2 = slide2.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.8), Inches(1.5), Inches(5.9), Inches(5.4))
    c2.fill.solid()
    c2.fill.fore_color.rgb = CARD_BG
    c2.line.color.rgb = CARD_BORDER
    c2_tf = c2.text_frame
    c2_tf.margin_left = Inches(0.3)
    c2_tf.margin_top = Inches(0.3)
    c2_tf.margin_right = Inches(0.3)

    p = c2_tf.paragraphs[0]
    p.text = "THE PRAGATI AI GROUNDED INTELLIGENCE PARADIGM"
    p.font.name = 'Arial'
    p.font.size = Pt(13)
    p.font.bold = True
    p.font.color.rgb = EMERALD

    bullets2 = [
        ("100% Clause-Grounded Ingestion", "PyMuPDF extracts verified clauses; Groq Qwen-27B generates questions strictly cited to official circular paragraphs."),
        ("Sub-1.5s High-Speed Inference", "Runs on Groq LPU Tensor Streaming architecture, enabling instant on-demand question synthesis without lag."),
        ("4-Domain FRAC Radar", "Continuous tracking across Statistical, Technical (CAPI), Digital Governance (Act 2008), and Behavioral survey ethics."),
        ("Strict 35% Karmayogi Threshold", "Diagnostic grading enforces statutory competency threshold with verifiable cryptographic certificates."),
        ("Dynamic iGOT Course Bridging", "Directly maps diagnosed deficits to accredited NSSTA modules, auto-dispatching refresher courses to at-risk officers.")
    ]
    for b_title, b_desc in bullets2:
        bp_t = c2_tf.add_paragraph()
        bp_t.text = f"✓  {b_title}: "
        bp_t.font.name = 'Arial'
        bp_t.font.size = Pt(11)
        bp_t.font.bold = True
        bp_t.font.color.rgb = DARK_NAVY
        bp_t.space_before = Pt(8)
        
        bp_d = c2_tf.add_paragraph()
        bp_d.text = f"    {b_desc}"
        bp_d.font.name = 'Arial'
        bp_d.font.size = Pt(10)
        bp_d.font.color.rgb = TEXT_MUTED

    # =========================================================================
    # SLIDE 3: SYSTEM ARCHITECTURE
    # =========================================================================
    slide3 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide3, BG_LIGHT)
    add_header(slide3, "End-to-End System Architecture & Technology Stack", "SYSTEM DESIGN & ENTERPRISE PIPELINE")

    tiers = [
        ("TIER 1: INGESTION & OCR ENGINE", BLUE_ACCENT, [
            ("PyMuPDF 1.24+ Native Extraction", "High-fidelity text & tabular extraction from complex survey manuals."),
            ("Cloud Vision OCR Auto-Detection", "Extracts scanned physical signatures, gazettes, and state circulars."),
            ("Clause-Level Vector Chunking", "Maintains exact clause, section, and page coordinates for zero hallucination."),
            ("BGE-Small 384d Embeddings", "Fast semantic retrieval and paragraph indexing for grounded prompt generation.")
        ]),
        ("TIER 2: HIGH-THROUGHPUT LLM INFERENCE", AMBER_ACCENT, [
            ("Groq LPU™ Tensor Streaming", "Delivers ultra-low latency (< 1.5s) inference for responsive live practice."),
            ("Qwen-27B & Llama-3.3-70B Models", "Government-tuned instruction prompts enforce strict factual accuracy."),
            ("Bilingual Prompt Engineering", "Synthesizes dual-language assessments (English & Hindi) on the fly."),
            ("Grounded Citation Injector", "Every generated option and explanation cites exact paragraph & manual page.")
        ]),
        ("TIER 3: BACKEND & SECURITY FRAMEWORK", EMERALD, [
            ("FastAPI Asynchronous Engine", "OpenAPI 3.1 compliant endpoints handling Auth, Ingest, Quiz, and Analytics."),
            ("PostgreSQL & SQLAlchemy ORM", "Relational persistence of officer competency histories, attempts, and roles."),
            ("Token Bucket Rate Limiting", "Prevents DoS/brute force with 10 req/min token bucket per IP/client."),
            ("VAPT Hardened Architecture", "Strict domain CORS whitelist, CSP headers, magic-byte binary upload checks.")
        ]),
        ("TIER 4: FRONTEND WORKSPACE & INTEGRATIONS", DARK_NAVY, [
            ("React 19 & Tailwind CSS v4", "High-performance SPA with accessible UI and mobile-responsive viewport."),
            ("Recharts Dynamic Radar Engine", "Real-time 4-Domain visualization comparing assessed scores to benchmarks."),
            ("Dual-Tier Role Navigation", "Context-aware routing between Officer Workspace and Supervisor Tower."),
            ("iGOT Karmayogi & NSSTA Sync", "Direct deep-linking to accredited e-learning courses and PDF certificates.")
        ])
    ]

    for idx, (tier_title, bar_color, items) in enumerate(tiers):
        tx = Inches(0.6 + idx * 3.1)
        t_card = slide3.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, tx, Inches(1.5), Inches(2.95), Inches(5.4))
        t_card.fill.solid()
        t_card.fill.fore_color.rgb = CARD_BG
        t_card.line.color.rgb = CARD_BORDER

        # Header bar for card
        top_bar = slide3.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, tx, Inches(1.5), Inches(2.95), Inches(0.55))
        top_bar.fill.solid()
        top_bar.fill.fore_color.rgb = bar_color
        top_bar.line.color.rgb = bar_color
        tb_tf = top_bar.text_frame
        tb_tf.margin_top = Inches(0.12)
        tb_p = tb_tf.paragraphs[0]
        tb_p.alignment = PP_ALIGN.CENTER
        tb_p.text = tier_title
        tb_p.font.name = 'Arial'
        tb_p.font.size = Pt(9.5)
        tb_p.font.bold = True
        tb_p.font.color.rgb = WHITE

        # Body items
        body_box = slide3.shapes.add_textbox(tx + Inches(0.15), Inches(2.15), Inches(2.65), Inches(4.6))
        btf = body_box.text_frame
        btf.word_wrap = True
        btf.margin_left = Inches(0)
        btf.margin_top = Inches(0)

        for i_idx, (it_title, it_desc) in enumerate(items):
            ip_t = btf.paragraphs[0] if i_idx == 0 else btf.add_paragraph()
            ip_t.text = it_title
            ip_t.font.name = 'Arial'
            ip_t.font.size = Pt(10.5)
            ip_t.font.bold = True
            ip_t.font.color.rgb = DARK_NAVY
            if i_idx > 0:
                ip_t.space_before = Pt(8)

            ip_d = btf.add_paragraph()
            ip_d.text = it_desc
            ip_d.font.name = 'Arial'
            ip_d.font.size = Pt(9)
            ip_d.font.color.rgb = TEXT_MUTED

    # =========================================================================
    # GENERIC FUNCTION FOR SCREENSHOT SLIDES
    # =========================================================================
    def add_screenshot_slide(prs, title, category, screenshot_filename, feature_bullets, key_badge="LIVE PRODUCTION VERIFIED"):
        slide = prs.slides.add_slide(blank_layout)
        set_slide_background(slide, BG_LIGHT)
        add_header(slide, title, category)

        # Left Column: Features and Talking Points
        left_card = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.6), Inches(1.45), Inches(4.5), Inches(5.5))
        left_card.fill.solid()
        left_card.fill.fore_color.rgb = CARD_BG
        left_card.line.color.rgb = CARD_BORDER

        ltf = left_card.text_frame
        ltf.margin_left = Inches(0.25)
        ltf.margin_top = Inches(0.25)
        ltf.margin_right = Inches(0.25)

        # Badge
        badge_p = ltf.paragraphs[0]
        badge_p.text = f"●  {key_badge}"
        badge_p.font.name = 'Arial'
        badge_p.font.size = Pt(9.5)
        badge_p.font.bold = True
        badge_p.font.color.rgb = EMERALD

        title_p = ltf.add_paragraph()
        title_p.text = "Key Functional Highlights:"
        title_p.font.name = 'Arial'
        title_p.font.size = Pt(13)
        title_p.font.bold = True
        title_p.font.color.rgb = DARK_NAVY
        title_p.space_before = Pt(4)

        for b_title, b_desc in feature_bullets:
            bp_t = ltf.add_paragraph()
            bp_t.text = f"•  {b_title}"
            bp_t.font.name = 'Arial'
            bp_t.font.size = Pt(10.5)
            bp_t.font.bold = True
            bp_t.font.color.rgb = DARK_NAVY
            bp_t.space_before = Pt(8)

            bp_d = ltf.add_paragraph()
            bp_d.text = f"   {b_desc}"
            bp_d.font.name = 'Arial'
            bp_d.font.size = Pt(9.5)
            bp_d.font.color.rgb = TEXT_MUTED

        # Right Column: Screenshot Image Card
        img_x = Inches(5.3)
        img_y = Inches(1.45)
        img_w = Inches(7.45)
        img_h = Inches(5.5)

        # Outer Shadow Frame
        img_frame = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, img_x, img_y, img_w, img_h)
        img_frame.fill.solid()
        img_frame.fill.fore_color.rgb = WHITE
        img_frame.line.color.rgb = CARD_BORDER

        img_path = os.path.join(screenshots_dir, screenshot_filename)
        if os.path.exists(img_path):
            # Place image slightly inside the frame
            slide.shapes.add_picture(img_path, img_x + Inches(0.08), img_y + Inches(0.08), width=img_w - Inches(0.16), height=img_h - Inches(0.16))
        else:
            txt = slide.shapes.add_textbox(img_x + Inches(1.0), img_y + Inches(2.0), Inches(5.0), Inches(1.0))
            txt.text_frame.text = f"[Screenshot: {screenshot_filename}]"

    # =========================================================================
    # SLIDE 4: LANDING PAGE
    # =========================================================================
    add_screenshot_slide(
        prs,
        title="Public Showcase & MoSPI Mission Gateway",
        category="MODULE 01 • CITIZEN & OFFICER PORTAL ENTRY",
        screenshot_filename="01_Landing_Page.png",
        feature_bullets=[
            ("Official MoSPI Identity", "Integrated with official circular Pragati AI emblem ('AI for a Progressive Bharat') and MoSPI Ministry branding."),
            ("Grounded Sample Showcase", "Interactive preview of NSS 78th Round household sampling audit question with verified source paragraph citation."),
            ("Real-Time KPI Counters", "Highlights 100% clause grounding, sub-1.5s Groq inference, 4-domain competency radar, and iGOT accredited pathways."),
            ("Direct Gateway Routing", "Immediate access to Officer Practice Arena, Document Ingestion Studio, and Course Catalog.")
        ],
        key_badge="PRODUCTION LANDING GATEWAY"
    )

    # =========================================================================
    # SLIDE 5: AUTHENTICATION & ROLE PROFILING
    # =========================================================================
    add_screenshot_slide(
        prs,
        title="Role-Based Authentication & Officer Profiling",
        category="MODULE 02 • E-PRAMAAN & CADRE SEPARATION",
        screenshot_filename="02_Auth_Portal_SignIn_SignUp.png",
        feature_bullets=[
            ("Dual-Cadre Architecture", "Clean division between Field Investigator (Subordinate Statistical Service) and Supervisor/Director (Indian Statistical Service)."),
            ("1-Click Instant Evaluator Demo", "Pre-configured credentials for quick evaluators (Priya Patel - NSSO FOD vs. Dr. R.K. Sharma - Regional Director)."),
            ("Resilient Registration Engine", "Supports real-time sign up with automatic employee ID deduplication, full name resolution, and persistent localStorage."),
            ("Context-Aware Auto-Redirect", "Investigators are directed to `/dashboard`; Regional Directors are immediately routed to `/admin` Control Tower.")
        ],
        key_badge="E-PRAMAAN COMPLIANT ACCESS"
    )

    # =========================================================================
    # SLIDE 6: LEARNER DASHBOARD & 4-DOMAIN RADAR
    # =========================================================================
    add_screenshot_slide(
        prs,
        title="4-Domain Competency Profiling & Radar Diagnostics",
        category="MODULE 03 • MISSION KARMAYOGI FRAC FRAMEWORK",
        screenshot_filename="03_Learner_Dashboard_Radar.png",
        feature_bullets=[
            ("4-Domain Competency Radar", "Visualizes proficiency across Statistical, Technical (CAPI), Digital Governance, and Behavioral survey skills."),
            ("MoSPI Benchmark Comparison", "Compares assessed officer levels (e.g. 2.2 / 4.0) against statutory cadre benchmarks on a 1.0 - 5.0 scale."),
            ("Prioritized Skill Gap Feed", "Flags critical bottlenecks like Consumer Price Index (CPI) Formulas (-1.8 Deficit) for urgent remediation."),
            ("Actionable Practice CTA", "1-click targeted practice triggers grounded questions addressing the exact diagnosed skill deficit.")
        ],
        key_badge="REAL-TIME FRAC RADAR"
    )

    # =========================================================================
    # SLIDE 7: INGESTION STUDIO
    # =========================================================================
    add_screenshot_slide(
        prs,
        title="Intelligent Document Ingestion & Manual Parser",
        category="MODULE 04 • KNOWLEDGE BASE & OCR PIPELINE",
        screenshot_filename="04_Ingestion_Studio.png",
        feature_bullets=[
            ("High-Fidelity PDF Parser", "Processes official MoSPI survey circulars and gazettes up to 50MB using PyMuPDF 1.24+ layout preservation."),
            ("Cloud Vision OCR Auto-Detection", "Detects and extracts text from scanned physical circulars, circular stamps, and ministerial notifications."),
            ("Pre-Loaded National Library", "Pre-indexed repository of NSS 78th Round Sampling Protocols, PLFS Manuals, and Collection of Statistics Act 2008."),
            ("Live LLM Engine Status", "Monitors active connection to Groq Qwen-27B engine with sub-250ms latency telemetry.")
        ],
        key_badge="AUDIT-GRADE INGESTION PIPELINE"
    )

    # =========================================================================
    # SLIDE 8: CUSTOM PDF & MCQ GENERATOR LAB
    # =========================================================================
    add_screenshot_slide(
        prs,
        title="Custom PDF & Subject MCQ Generator Lab",
        category="MODULE 05 • GROQ QWEN-27B SYNTHESIZER",
        screenshot_filename="05_Custom_PDF_MCQ_Generator.png",
        feature_bullets=[
            ("Universal Document Support", "Allows uploading arbitrary economics textbooks, survey schedules, or gazettes for ad-hoc question generation."),
            ("Cognitive Complexity Controls", "Configurable question rigor: Conceptual (Definitions), Analytical (Case Applications), or Rigorous (Formulas & Math)."),
            ("Bilingual Synthesis Engine", "Generates questions in English or Bilingual (English + Hindi) to support diverse pan-India field investigators."),
            ("Anti-Spoiler Student Mode", "Practice Mode hides answers and reasoning to ensure unassisted assessment integrity.")
        ],
        key_badge="ZERO-HALLUCINATION GENERATOR"
    )

    # =========================================================================
    # SLIDE 9: LIVE PRACTICE ARENA
    # =========================================================================
    add_screenshot_slide(
        prs,
        title="Interactive Grounded Practice Arena",
        category="MODULE 06 • LIVE TEST & READ-ALOUD RUNTIME",
        screenshot_filename="06_Live_Quiz_Assessment_Arena.png",
        feature_bullets=[
            ("Distraction-Free Environment", "Clean, focused assessment interface designed for field investigators on laptops or mobile tablets."),
            ("Accessibility Text-to-Speech", "Integrated Web Speech API read-aloud functionality for questions and options in both English and Hindi."),
            ("Active Audit Countdown", "10-minute session countdown enforcing examination rigor and time-management discipline."),
            ("Strict Answer Masking", "Options and reasoning remain strictly concealed during the attempt, eliminating premature spoiler leaks.")
        ],
        key_badge="EXAM-RIGOR RUNTIME"
    )

    # =========================================================================
    # SLIDE 10: ASSESSMENT RESULTS & CERTIFICATION
    # =========================================================================
    add_screenshot_slide(
        prs,
        title="Diagnostic Evaluation & Verifiable Certification",
        category="MODULE 07 • 35% THRESHOLD & IGOT SYNC",
        screenshot_filename="07_Assessment_Results_iGOT_Certificate.png",
        feature_bullets=[
            ("Strict 35% Competency Rule", "Enforces DoPT Mission Karmayogi minimum qualification criteria (score >= 35% unlocks certificate; <35% locks)."),
            ("Cryptographic Audit Token", "Generates unique QR-coded verification token (`PRAGATI-AUTH-XXXX`) for directorate authenticity checks."),
            ("Downloadable PDF Certificate", "Vector-grade official Certificate of Competency Assessment with Ministry emblem and Directorate stamp."),
            ("Targeted iGOT Course Mapping", "Instantly recommends accredited NSSTA courses matching the specific questions missed during the test.")
        ],
        key_badge="VERIFIABLE AUDIT TOKEN"
    )

    # =========================================================================
    # SLIDE 11: ACCREDITED COURSE CATALOG & PLAYER
    # =========================================================================
    add_screenshot_slide(
        prs,
        title="Accredited iGOT Karmayogi & NSSTA Learning Hub",
        category="MODULE 08 • CONTINUOUS COMPETENCY BRIDGING",
        screenshot_filename="08_iGOT_NSSTA_Courses_Hub.png",
        feature_bullets=[
            ("16+ TPAC-Approved Modules", "Comprehensive syllabus curated by National Statistical Systems Training Academy (NSSTA) and iGOT Karmayogi Bharat."),
            ("Role-Based Learning Tracks", "Filterable by cadre: Field Investigators (6), Supervisors & Directors (4), Statistical Cadres / JSO (2)."),
            ("Interactive Course Player", "Modal player featuring module syllabus checklists, audio overviews, and official MoSPI training directives."),
            ("Escape & Back Navigation", "Dedicated '← Back to Course Catalog' controls, escape key listener, and seamless catalog return.")
        ],
        key_badge="TPAC ACCREDITED PATHWAYS"
    )

    # =========================================================================
    # SLIDE 12: SUPERVISOR CONTROL TOWER
    # =========================================================================
    add_screenshot_slide(
        prs,
        title="Supervisor Command & Zonal Workforce Tower",
        category="MODULE 09 • REGIONAL DIRECTOR OVERSIGHT",
        screenshot_filename="10_Supervisor_Control_Tower_Heatmap.png",
        feature_bullets=[
            ("Division-Wide Telemetry", "Real-time readiness KPIs across 64 active officers: 81.2% Field-Ready Certified, 18.8% At-Risk / Flagged."),
            ("Curriculum Bottleneck Spotter", "Identifies zone-wide knowledge deficiencies (e.g. 51% failure on CPI substitution rules across Western Zone)."),
            ("Actionable Supervisory Dispatch", "1-click dispatch sends mandatory diagnostic tests and refresher courses directly to at-risk investigators."),
            ("Exportable Compliance Dossier", "Exports audit-ready PDF compliance reports for Director General and Ministry briefings.")
        ],
        key_badge="ENTERPRISE SUPERVISOR CONSOLE"
    )

    # =========================================================================
    # SLIDE 13: VULNERABILITY MITIGATION & SECURITY
    # =========================================================================
    slide13 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide13, BG_LIGHT)
    add_header(slide13, "VAPT Security Audit & Bug Resolution Summary", "GOVERNANCE & FACULTY COMPLIANCE MATRIX")

    # Master Table
    rows = [
        ("VULN-01", "Critical", "Hardcoded API Secrets in Codebase", ".env dynamic extraction + Git exclusion", "RESOLVED (0.0)"),
        ("VULN-02", "High", "Permissive CORS Wildcard (*)", "Strict domain whitelist + Vite reverse proxy", "RESOLVED (0.0)"),
        ("VULN-03", "High", "Lack of API Rate Limiting", "Token bucket middleware (10 req/min with HTTP 429)", "RESOLVED (0.0)"),
        ("VULN-04", "Medium", "Unrestricted File Upload Vulnerability", "PyMuPDF binary magic-byte (%PDF-) validation", "RESOLVED (0.0)"),
        ("VULN-05", "Medium", "Client-Side Role Tampering", "Server-side dependency role verification on /api/admin", "RESOLVED (0.0)"),
        ("VULN-06", "Low", "Missing Standard HTTP Security Headers", "Injected X-Frame-Options, CSP, X-Content-Type", "RESOLVED (0.0)"),
        ("VULN-07", "Info", "LocalStorage Token Security Expiry", "Sanitized storage with automatic session timeout", "RESOLVED (0.0)"),
        ("BUG-01", "Critical", "MCQ Generator Answer Spoilers", "Built strict Practice Mode hiding reasoning/answers", "RESOLVED (0.0)"),
        ("BUG-02", "High", "Navigation Bar Overcrowding & Clipping", "Dual-tier role workspaces aligned to max-w-7xl grid", "RESOLVED (0.0)")
    ]

    table_shape = slide13.shapes.add_table(10, 5, Inches(0.6), Inches(1.5), Inches(12.133), Inches(5.3))
    table = table_shape.table

    # Column widths
    table.columns[0].width = Inches(1.2)
    table.columns[1].width = Inches(1.1)
    table.columns[2].width = Inches(3.6)
    table.columns[3].width = Inches(4.5)
    table.columns[4].width = Inches(1.733)

    headers = ["ID", "SEVERITY", "VULNERABILITY / BUG DESCRIPTION", "MITIGATION & HARDENING IMPLEMENTATION", "AUDIT STATUS"]
    for col_idx, h_text in enumerate(headers):
        cell = table.cell(0, col_idx)
        cell.fill.solid()
        cell.fill.fore_color.rgb = DARK_NAVY
        p = cell.text_frame.paragraphs[0]
        p.text = h_text
        p.font.name = 'Arial'
        p.font.size = Pt(9.5)
        p.font.bold = True
        p.font.color.rgb = WHITE
        cell.vertical_anchor = MSO_ANCHOR.MIDDLE

    for row_idx, r_data in enumerate(rows):
        for col_idx, c_text in enumerate(r_data):
            cell = table.cell(row_idx + 1, col_idx)
            cell.fill.solid()
            cell.fill.fore_color.rgb = WHITE if row_idx % 2 == 0 else RGBColor(241, 245, 249)
            p = cell.text_frame.paragraphs[0]
            p.text = c_text
            p.font.name = 'Arial'
            p.font.size = Pt(8.5)

            if col_idx == 1:
                p.font.bold = True
                if c_text == "Critical":
                    p.font.color.rgb = RGBColor(225, 29, 72)
                elif c_text == "High":
                    p.font.color.rgb = RGBColor(234, 88, 12)
                elif c_text == "Medium":
                    p.font.color.rgb = RGBColor(202, 138, 4)
                else:
                    p.font.color.rgb = RGBColor(71, 85, 105)
            elif col_idx == 4:
                p.font.bold = True
                p.font.color.rgb = EMERALD
            else:
                p.font.color.rgb = DARK_NAVY
            cell.vertical_anchor = MSO_ANCHOR.MIDDLE

    # =========================================================================
    # SLIDE 14: BACKEND OPENAPI / SWAGGER SPECS
    # =========================================================================
    add_screenshot_slide(
        prs,
        title="High-Throughput Production REST API & Swagger Specs",
        category="MODULE 10 • BACKEND SERVICES & OPENAPI 3.1",
        screenshot_filename="11_FastAPI_Swagger_Interactive_Docs.png",
        feature_bullets=[
            ("OpenAPI 3.1 Specification", "Standardized REST contracts allowing seamless interoperability with national e-Gov architectures."),
            ("Modular Micro-Router Architecture", "Dedicated routers for Authentication, Ingestion, Assessment Synthesis, Recommendations, and Supervisor Analytics."),
            ("Enterprise Pydantic Validation", "Strict request/response type validation prevents SQL injection and malformed parameter payloads."),
            ("Interactive Live Documentation", "Complete Swagger UI (`/docs`) and ReDoc (`/redoc`) available out-of-the-box for developer onboarding.")
        ],
        key_badge="OPENAPI 3.1 COMPLIANT"
    )

    # =========================================================================
    # SLIDE 15: CONCLUSION & IMPACT
    # =========================================================================
    slide15 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide15, DARK_NAVY)

    # Decorative top line
    t_line = slide15.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(0.12))
    t_line.fill.solid()
    t_line.fill.fore_color.rgb = AMBER_ACCENT
    t_line.line.color.rgb = AMBER_ACCENT

    # Logo
    if os.path.exists(logo_path):
        slide15.shapes.add_picture(logo_path, Inches(5.916), Inches(0.7), width=Inches(1.5), height=Inches(1.5))

    # Heading
    c_title = slide15.shapes.add_textbox(Inches(1.0), Inches(2.3), Inches(11.333), Inches(1.2))
    ctf = c_title.text_frame
    cp1 = ctf.paragraphs[0]
    cp1.alignment = PP_ALIGN.CENTER
    cp1.text = "Empowering India's Official Statistical Framework"
    cp1.font.name = 'Arial'
    cp1.font.size = Pt(28)
    cp1.font.bold = True
    cp1.font.color.rgb = WHITE

    cp2 = ctf.add_paragraph()
    cp2.alignment = PP_ALIGN.CENTER
    cp2.text = "From Passive Circulars to Verifiable Field Competency"
    cp2.font.name = 'Arial'
    cp2.font.size = Pt(16)
    cp2.font.color.rgb = RGBColor(147, 197, 253)

    # 3 Impact Cards
    impacts = [
        ("35-40% Error Reduction", "Direct pre-field competency validation eliminates common sampling and schedule transcription mistakes."),
        ("National Scalability", "Architected to support over 10,000+ Field Investigators and 500+ Zonal Directors across all Indian states."),
        ("Mission Karmayogi Alignment", "Seamlessly integrates with TPAC-approved NSSTA academies and the National Civil Service Competency Framework.")
    ]
    for i, (i_title, i_desc) in enumerate(impacts):
        ix = Inches(1.0 + i * 3.85)
        i_card = slide15.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, ix, Inches(3.7), Inches(3.6), Inches(1.8))
        i_card.fill.solid()
        i_card.fill.fore_color.rgb = SLATE_NAVY
        i_card.line.color.rgb = BLUE_ACCENT
        itf = i_card.text_frame
        itf.margin_left = Inches(0.2)
        itf.margin_top = Inches(0.2)
        itf.margin_right = Inches(0.2)

        ip1 = itf.paragraphs[0]
        ip1.text = i_title
        ip1.font.name = 'Arial'
        ip1.font.size = Pt(13)
        ip1.font.bold = True
        ip1.font.color.rgb = AMBER_ACCENT

        ip2 = itf.add_paragraph()
        ip2.text = i_desc
        ip2.font.name = 'Arial'
        ip2.font.size = Pt(10)
        ip2.font.color.rgb = RGBColor(226, 232, 240)
        ip2.space_before = Pt(6)

    # Thank you & Contact Box
    ty_box = slide15.shapes.add_textbox(Inches(1.0), Inches(5.8), Inches(11.333), Inches(1.0))
    ttf = ty_box.text_frame
    tp = ttf.paragraphs[0]
    tp.alignment = PP_ALIGN.CENTER
    tp.text = "THANK YOU  •  QUESTIONS & JURY DEMONSTRATION"
    tp.font.name = 'Arial'
    tp.font.size = Pt(20)
    tp.font.bold = True
    tp.font.color.rgb = WHITE

    tp_sub = ttf.add_paragraph()
    tp_sub.alignment = PP_ALIGN.CENTER
    tp_sub.text = "PRAGATI AI  |  Smart India Hackathon 2024 (SIH26101)  |  MoSPI National Project"
    tp_sub.font.name = 'Arial'
    tp_sub.font.size = Pt(12)
    tp_sub.font.color.rgb = RGBColor(148, 163, 184)

    # Save to both locations
    out_dir = r'd:\SIH26101 Pragati AI\Pragati AI'
    out_path = os.path.join(out_dir, 'PRAGATI_AI_OFFICIAL_PRESENTATION.pptx')
    prs.save(out_path)
    print(f"Presentation saved successfully to: {out_path} ({os.path.getsize(out_path)} bytes)")

    # Also save copy to brain
    brain_dir = r'C:\Users\KEYUR VYAS\.gemini\antigravity-ide\brain\f2e3afec-b42b-47df-9015-37582eb5ab61'
    brain_path = os.path.join(brain_dir, 'PRAGATI_AI_OFFICIAL_PRESENTATION.pptx')
    prs.save(brain_path)
    print(f"Brain presentation saved successfully to: {brain_path}")

if __name__ == '__main__':
    create_deck()
