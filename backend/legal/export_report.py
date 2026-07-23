# legal/export_report.py

import os
import re
from datetime import datetime

from docx import Document
from docx.shared import Pt, Inches

from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
    Image
)

from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER


COMPANY = "JUSTICE ON CALL"
WEBSITE = "justiceoncall.ca"

BASE_DIR = os.path.dirname(
    os.path.dirname(os.path.abspath(__file__))
)

LOGO_PATH = os.path.join(
    BASE_DIR,
    "assets",
    "justiceoncall_logo.png"
)


# --------------------------------------
# FILE NAME
# --------------------------------------

def clean_filename(value):

    value = str(value)

    value = value.replace("/", "_")
    value = value.replace(" ", "_")

    value = re.sub(
        r"[^A-Za-z0-9_-]",
        "",
        value
    )

    return value



def report_filename(data):

    date = datetime.now().strftime(
        "%Y-%m-%d"
    )

    document_type = clean_filename(
        data.get(
            "document_type",
            "Document"
        )
    )

    file_number = clean_filename(
        data.get(
            "file_number",
            ""
        )
    )

    if file_number:

        return (
            f"JusticeOnCall_"
            f"{document_type}_"
            f"{file_number}_"
            f"{date}"
        )

    return (
        f"JusticeOnCall_"
        f"{document_type}_"
        f"{date}"
    )



# --------------------------------------
# COMMON DATA
# --------------------------------------

def report_date():

    return datetime.now().strftime(
        "%B %d, %Y"
    )



# --------------------------------------
# WORD EXPORT
# --------------------------------------

def create_docx(data, output):

    doc = Document()

    section = doc.sections[0]

    section.top_margin = Inches(2)
    section.bottom_margin = Inches(2)
    section.left_margin = Inches(2)
    section.right_margin = Inches(2)


    style = doc.styles["Normal"]

    style.font.name = "Arial"
    style.font.size = Pt(12)

    style.paragraph_format.line_spacing = 2



    footer = section.footer.paragraphs[0]

    footer.text = (
        f"{WEBSITE}"
    )

    footer.alignment = 1



    if os.path.exists(LOGO_PATH):

        doc.add_picture(
            LOGO_PATH,
            width=Inches(1.2)
        )


    title = doc.add_heading(
        "JUSTICE ON CALL\nFact Report",
        level=1
    )

    title.alignment = 1



    doc.add_paragraph(
        f"Source Document: "
        f"{data.get('source_filename','')}\n\n"
        f"Generated: {report_date()}"
    )


    # ----------------------------
    # DOCUMENT INFORMATION
    # ----------------------------

    doc.add_heading(
        "1. DOCUMENT INFORMATION",
        level=2
    )


    table = doc.add_table(
        rows=0,
        cols=2
    )


    fields = [

        (
            "Document Type",
            data.get("document_type","")
        ),

        (
            "Court",
            data.get("court_or_tribunal","")
        ),

        (
            "File Number",
            data.get("file_number","")
        )

    ]


    for a,b in fields:

        row = table.add_row().cells

        row[0].text = a
        row[1].text = b



    # ----------------------------
    # PARTIES
    # ----------------------------

    doc.add_heading(
        "2. PARTIES",
        level=2
    )


    parties = doc.add_table(
        rows=0,
        cols=2
    )


    for a,b in [

        (
            "Plaintiff",
            data.get("plaintiff","")
        ),

        (
            "Defendant",
            data.get("defendant","")
        )

    ]:

        row = parties.add_row().cells

        row[0].text = a
        row[1].text = b



    sections = [

        (
            "3. IMPORTANT DATES",
            "dates"
        ),

        (
            "4. FACTS IDENTIFIED",
            "facts"
        ),

        (
            "5. EVIDENCE",
            "evidence"
        ),

        (
            "6. ATTACHMENTS",
            "attachments"
        ),

        (
            "7. MISSING INFORMATION",
            "missing"
        )

    ]


    for heading,key in sections:

        doc.add_heading(
            heading,
            level=2
        )


        items = data.get(
            key,
            []
        )


        if items:

            for item in items:

                doc.add_paragraph(
                    "• " + str(item)
                )

        else:

            doc.add_paragraph(
                "No information identified."
            )



    # ----------------------------
    # ORIGINAL TEXT
    # ----------------------------

    doc.add_heading(
        "8. ORIGINAL DOCUMENT TEXT",
        level=2
    )


    doc.add_paragraph(
        data.get(
            "original_text",
            "No extracted text available."
        )
    )


    doc.save(output)



# --------------------------------------
# PDF EXPORT
# --------------------------------------

def create_pdf(data, output):

    pdf = SimpleDocTemplate(

        output,

        pagesize=letter,

        leftMargin=144,
        rightMargin=144,
        topMargin=144,
        bottomMargin=144
    )


    styles = getSampleStyleSheet()


    normal = ParagraphStyle(

        "Arial12",

        parent=styles["Normal"],

        fontName="Helvetica",

        fontSize=12,

        leading=24
    )


    title = ParagraphStyle(

        "Title",

        parent=normal,

        alignment=TA_CENTER,

        fontSize=16
    )


    content = []


    if os.path.exists(LOGO_PATH):

        content.append(
            Image(
                LOGO_PATH,
                width=80,
                height=80
            )
        )


    content.append(
        Paragraph(
            COMPANY,
            title
        )
    )


    content.append(
        Paragraph(
            "Fact Report",
            title
        )
    )


    content.append(
        Spacer(1,20)
    )


    content.append(
        Paragraph(
            f"Source Document: "
            f"{data.get('source_filename','')}",
            normal
        )
    )


    content.append(
        Paragraph(
            f"Generated: {report_date()}",
            normal
        )
    )


    content.append(
        Spacer(1,20)
    )


    rows = [

        [
            "Document Type",
            data.get("document_type","")
        ],

        [
            "Court",
            data.get("court_or_tribunal","")
        ],

        [
            "File Number",
            data.get("file_number","")
        ],

        [
            "Plaintiff",
            data.get("plaintiff","")
        ],

        [
            "Defendant",
            data.get("defendant","")
        ]

    ]


    table = Table(rows)


    table.setStyle(

        TableStyle(

            [
                (
                    "GRID",
                    (0,0),
                    (-1,-1),
                    .5,
                    None
                )
            ]

        )

    )


    content.append(table)


    for heading,key in [

        ("Important Dates","dates"),
        ("Facts Identified","facts"),
        ("Evidence","evidence"),
        ("Attachments","attachments"),
        ("Missing Information","missing")

    ]:


        content.append(
            Paragraph(
                heading,
                title
            )
        )


        for item in data.get(key,[]):

            content.append(
                Paragraph(
                    "• " + str(item),
                    normal
                )
            )


            content.append(
                Spacer(1,8)
            )



    content.append(
        Paragraph(
            "8. ORIGINAL DOCUMENT TEXT",
            title
        )
    )


    content.append(
        Paragraph(
            data.get(
                "original_text",
                "No extracted text available."
            ),
            normal
        )
    )



    def footer(canvas, doc):

        canvas.saveState()

        canvas.setFont(
            "Helvetica",
            9
        )

        canvas.drawCentredString(

            letter[0] / 2,

            30,

            f"{WEBSITE} | Page {doc.page}"

        )

        canvas.restoreState()



    pdf.build(

        content,

        onFirstPage=footer,

        onLaterPages=footer

    )



# compatibility

export_pdf = create_pdf

export_docx = create_docx
