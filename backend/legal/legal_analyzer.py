import re


def detect_document_type(text):
    t = text.lower()

    if "affidavit of service" in t:
        return "Affidavit of Service"

    if "affidavit" in t:
        return "Affidavit"

    if "plaintiff's claim" in t or "plaintiffs claim" in t:
        return "Small Claims Court Claim"

    if "notice of termination" in t and "landlord" in t:
        return "LTB Notice"

    if "application about a tenant" in t:
        return "LTB Application"

    if "statement of claim" in t:
        return "Statement of Claim"

    return "Unknown Legal Document"


def detect_tribunal(text):
    t = text.lower()

    if "landlord and tenant board" in t or "ltb" in t:
        return "Ontario Landlord and Tenant Board"

    if "small claims court" in t:
        return "Ontario Small Claims Court"

    if "superior court of justice" in t:
        return "Ontario Superior Court of Justice"

    return ""


def extract_claim_number(text):
    patterns = [
        r"claim\s*(?:no\.?|number)\s*[:\s]*([A-Z0-9\-]+)",
        r"claim no\.\s*([A-Z0-9\-]+)"
    ]

    for p in patterns:
        m = re.search(p, text, re.I)
        if m:
            return m.group(1)

    return ""


def extract_file_number(text):
    patterns = [
        r"file\s*(?:no\.?|number)\s*[:\s]*([A-Z0-9\-]+)",
        r"file number\s*[:\s]*([A-Z0-9\-]+)"
    ]

    for p in patterns:
        m = re.search(p, text, re.I)
        if m:
            return m.group(1)

    return ""


def extract_parties(text):
    parties = {
        "applicant": "",
        "respondent": ""
    }

    t = text

    between = re.search(
        r"BETWEEN(.*?)(?:AND)",
        t,
        re.I | re.S
    )

    if between:
        block = between.group(1).strip()
        lines = [
            x.strip()
            for x in block.splitlines()
            if x.strip()
        ]

        if lines:
            parties["applicant"] = lines[-1]

    defendant = re.search(
        r"(?:AND|VS\.?)\s+(.*?)(?:DEFENDANT|RESPONDENT)",
        t,
        re.I | re.S
    )

    if defendant:
        parties["respondent"] = defendant.group(1).strip()

    return parties


def extract_evidence(text):
    evidence = []

    keywords = [
        "served",
        "document",
        "attached",
        "delivery",
        "email",
        "courier",
        "registered mail",
        "acceptance of service"
    ]

    for line in text.splitlines():

        line = line.strip()

        if not line:
            continue

        if any(k in line.lower() for k in keywords):
            evidence.append(line)

    return evidence[:20]


def analyze_document(text, facts=None):

    if facts is None:
        facts = {}

    document_type = detect_document_type(text)

    tribunal = detect_tribunal(text)

    analysis = {

        "document_type": document_type,

        "jurisdiction": "Ontario"
            if tribunal.startswith("Ontario")
            else "",

        "tribunal": tribunal,

        "parties": extract_parties(text),

        "facts": facts.get("facts", []),

        "dates": facts.get("dates", []),

        "evidence": extract_evidence(text),

        "orders_requested": facts.get(
            "orders_requested",
            []
        ),

        "missing_information": []

    }


    # Missing information rules

    if document_type in [
        "Affidavit",
        "Affidavit of Service"
    ]:

        if not re.search(
            r"my name is\s+([A-Z][A-Za-z ]+)",
            text,
            re.I
        ):
            analysis["missing_information"].append(
                "Name of person swearing affidavit"
            )


    if tribunal == "Ontario Landlord and Tenant Board":

        if not extract_file_number(text):

            analysis["missing_information"].append(
                "LTB file number"
            )


    if tribunal == "Ontario Small Claims Court":

        if not extract_claim_number(text):

            analysis["missing_information"].append(
                "Small Claims Court claim number"
            )


    return analysis
