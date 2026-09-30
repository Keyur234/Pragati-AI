import os
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter, landscape
from reportlab.lib.units import inch
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle

def generate_official_certificate(output_path: str, officer_name: str = "Priya Patel", score: float = 80.0):
    # Landscape Certificate
    doc = SimpleDocTemplate(
        output_path,
        pagesize=landscape(letter),
        leftMargin=0.5 * inch,
        rightMargin=0.5 * inch,
        topMargin=0.5 * inch,
        bottomMargin=0.5 * inch
    )

    styles = getSampleStyleSheet()
    
    title_style = ParagraphStyle(
        'CertTitle',
        fontName='Helvetica-Bold',
        fontSize=26,
        leading=30,
        alignment=1, # Center
        textColor=colors.HexColor("#0F172A")
    )
    subtitle_style = ParagraphStyle(
        'CertSub',
        fontName='Helvetica',
        fontSize=11,
        leading=15,
        alignment=1,
        textColor=colors.HexColor("#475569")
    )
    name_style = ParagraphStyle(
        'CertName',
        fontName='Helvetica-Bold',
        fontSize=22,
        leading=26,
        alignment=1,
        textColor=colors.HexColor("#1E3A8A")
    )
    body_style = ParagraphStyle(
        'CertBody',
        fontName='Helvetica',
        fontSize=10.5,
        leading=15,
        alignment=1,
        textColor=colors.HexColor("#334155")
    )
    meta_style = ParagraphStyle(
        'CertMeta',
        fontName='Helvetica',
        fontSize=8.5,
        leading=12,
        textColor=colors.HexColor("#475569")
    )

    story = []
    story.append(Spacer(1, 0.2 * inch))

    # Inner Border Container
    content = [
        [Paragraph("<font color='#B45309'><b>GOVERNMENT OF INDIA • MINISTRY OF STATISTICS AND PROGRAMME IMPLEMENTATION</b></font><br/><font size='8' color='#64748B'>NATIONAL SAMPLE SURVEY OFFICE (NSSO) • FIELD OPERATIONS DIVISION</font>", subtitle_style)],
        [Spacer(1, 0.15 * inch)],
        [Paragraph("CERTIFICATE OF OPERATIONAL COMPETENCY", title_style)],
        [Paragraph("Under the Framework for Roles, Activities, and Competencies (FRAC) • Mission Karmayogi (DoPT)", subtitle_style)],
        [Spacer(1, 0.15 * inch)],
        [Paragraph("This is to officially certify that", body_style)],
        [Spacer(1, 0.05 * inch)],
        [Paragraph(f"<b>{officer_name.upper()}</b>", name_style)],
        [Paragraph("Field Investigator (Grade II) • Employee ID: MoSPI-FI-2024-8821 • Western Zone", subtitle_style)],
        [Spacer(1, 0.1 * inch)],
        [Paragraph(f"has successfully completed the grounded diagnostic assessment on <b>NSS 78th Round Household Guidelines & Sampling Protocols</b>, securing an assessed score of <b>{score}%</b> (Qualifying Benchmark: ≥ 35.0%), thereby establishing verified field readiness and compliance with official MoSPI enumeration standards.", body_style)],
        [Spacer(1, 0.25 * inch)],
    ]

    # Footer signatures
    sig_data = [
        [
            Paragraph("<b>Audit Token:</b> PRAGATI-AUTH-88219-VERIFIED<br/><b>Evaluation Platform:</b> Pragati AI v1.0 (SIH26101)<br/><b>Issued Date:</b> September 18, 2026", meta_style),
            Paragraph("<b>Director General (FOD)</b><br/>Ministry of Statistics & Programme Implementation<br/><i>[Cryptographically Signed]</i>", meta_style)
        ]
    ]
    sig_table = Table(sig_data, colWidths=[5.0 * inch, 4.0 * inch])
    sig_table.setStyle(TableStyle([
        ('ALIGN', (1,0), (1,0), 'RIGHT'),
        ('TOPPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 0),
    ]))

    content.append([sig_table])

    main_table = Table(content, colWidths=[9.5 * inch])
    main_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor("#FFFFFF")),
        ('BOX', (0,0), (-1,-1), 3, colors.HexColor("#1E3A8A")),
        ('INNERGRID', (0,0), (-1,-1), 0, colors.transparent),
        ('TOPPADDING', (0,0), (-1,-1), 6),
        ('BOTTOMPADDING', (0,0), (-1,-1), 6),
        ('LEFTPADDING', (0,0), (-1,-1), 20),
        ('RIGHTPADDING', (0,0), (-1,-1), 20),
    ]))

    story.append(main_table)
    doc.build(story)
    print(f"Certificate PDF generated at: {output_path}")

if __name__ == "__main__":
    out_cert = r"d:\SIH26101 Pragati AI\Pragati AI\public\MoSPI_Competency_Certificate.pdf"
    generate_official_certificate(out_cert)
