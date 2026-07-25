import re


# ---------------------------------------------------------
# Clean text
# ---------------------------------------------------------

def clean_text(text):

    text = text.replace("\r", "\n")

    return [
        line.strip()
        for line in text.split("\n")
        if line.strip()
    ]



def unique(items):

    seen = set()
    result = []

    for item in items:

        item = item.strip()

        if item and item not in seen:
            seen.add(item)
            result.append(item)

    return result



# ---------------------------------------------------------
# Sections
# ---------------------------------------------------------

def split_sections(text):

    marker = "Instructions for Completing"

    pos = text.find(marker)

    if pos != -1:
        return text[:pos], text[pos:]

    return text, ""



# ---------------------------------------------------------
# Document
# ---------------------------------------------------------

def document_type(text):

    t = text.lower()

    if "affidavit of service" in t:
        return "Affidavit of Service"

    if "plaintiff's claim" in t:
        return "Plaintiff's Claim"

    if "defendant's claim" in t:
        return "Defendant's Claim"

    if "affidavit" in t:
        return "Affidavit"

    return "Unknown"



# ---------------------------------------------------------
# Court
# ---------------------------------------------------------

def detect_forum(text):

    t = text.lower()

    if "small claims court" in t:
        return "Ontario Small Claims Court"

    if "superior court of justice" in t:
        return "Ontario Superior Court of Justice"

    if "landlord and tenant board" in t:
        return "Ontario Landlord and Tenant Board"

    return ""



# ---------------------------------------------------------
# File number
# ---------------------------------------------------------

def extract_file_number(text):

    patterns = [

        r"\bSC-\d{2}-\d{8}-\d{4}\b",

        r"Claim Number:\s*([A-Z0-9\-]+)",

        r"Claim No\.?\s*[:\n ]+\s*([A-Z0-9\-]+)"

    ]


    for p in patterns:

        m = re.search(
            p,
            text,
            re.I
        )

        if m:

            return (
                m.group(1)
                if m.groups()
                else m.group(0)
            ).strip()


    return ""



# ---------------------------------------------------------
# Parties - USE FORM FIELDS
# ---------------------------------------------------------

def extract_parties(text):

    plaintiff = ""
    defendant = ""

    fields = re.search(
        r"--- FORM FIELDS ---(.*)",
        text,
        re.S
    )

    search = fields.group(1) if fields else text


    p = re.search(
        r"Plaintiff\(s\):\s*(.+)",
        search,
        re.I
    )

    if p:
        plaintiff = p.group(1).strip()



    d = re.search(
        r"Defendant\(s\):\s*(.+)",
        search,
        re.I
    )

    if d:
        defendant = d.group(1).strip()


    return plaintiff, defendant



# ---------------------------------------------------------
# Dates
# ---------------------------------------------------------

def extract_dates(text):

    months = (
        "JANUARY|FEBRUARY|MARCH|APRIL|MAY|JUNE|"
        "JULY|AUGUST|SEPTEMBER|OCTOBER|NOVEMBER|DECEMBER"
    )


    found = re.findall(
        rf"\b({months})\s+\d{{1,2}}(?:,\s*\d{{4}})?",
        text,
        re.I
    )


    return unique(
        [x.upper() for x in found]
    )



# ---------------------------------------------------------
# Evidence
# ---------------------------------------------------------

def extract_evidence(text):

    results = []

    keys = [
        "served",
        "service",
        "registered mail",
        "courier",
        "email",
        "delivery",
        "attached"
    ]


    for line in clean_text(text):

        low = line.lower()

        if any(k in low for k in keys):

            if len(line) < 180:
                results.append(line)


    return unique(results)



# ---------------------------------------------------------
# Attachments
# ---------------------------------------------------------

def extract_attachments(text):

    results=[]

    for line in clean_text(text):

        if "attach" in line.lower():
            results.append(line)


    return unique(results)



# ---------------------------------------------------------
# MAIN
# ---------------------------------------------------------

def extract_facts(text):


    form_text, instructions = split_sections(text)


    plaintiff, defendant = extract_parties(text)


    facts=[]

    if plaintiff:
        facts.append(
            "Plaintiff: " + plaintiff
        )

    if defendant:
        facts.append(
            "Defendant: " + defendant
        )


    return {


        "document": {

            "type":
                document_type(form_text),

            "court":
                detect_forum(form_text),

            "file_number":
                extract_file_number(text)

        },


        "parties": {
            "applicant": plaintiff,
            "respondent": defendant,
            "plaintiff": plaintiff,
            "defendant": defendant
       },

        "dates":
            extract_dates(text),


        "facts":
            facts,


        "evidence":
            extract_evidence(form_text),


        "attachments":
            extract_attachments(form_text),


        "original_text":
            text

    }
