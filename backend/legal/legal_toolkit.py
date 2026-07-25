from datetime import datetime, timedelta
from pydantic import Field


class Tools:

    def __init__(self):
        pass


    def get_user_profile(self, __user__: dict = {}) -> str:
        """
        Returns current user profile information.
        """

        if not __user__:
            return "Unknown user"

        return (
            f"Name: {__user__.get('name','Unknown')}\n"
            f"Email: {__user__.get('email','Unknown')}\n"
            f"ID: {__user__.get('id','Unknown')}"
        )


    def calculate_deadline(
        self,
        start_date: str = Field(..., description="Starting date YYYY-MM-DD"),
        days: int = Field(..., description="Number of days"),
    ) -> str:
        """
        Calculates a legal-style deadline date.
        """

        try:
            start = datetime.strptime(start_date, "%Y-%m-%d")
            deadline = start + timedelta(days=days)

            return (
                f"Start date: {start_date}\n"
                f"Deadline: {deadline.strftime('%Y-%m-%d')}"
            )

        except Exception:
            return "Invalid date format."


    def create_evidence_checklist(
        self,
        matter_type: str = Field(..., description="Type of legal matter")
    ) -> str:
        """
        Creates evidence collection checklist.
        """

        templates = {
            "tenant": [
                "Lease agreement",
                "Rent receipts",
                "Notice documents",
                "Communication records",
                "Photos/videos",
                "Witness information",
            ],
            "small_claims": [
                "Contract",
                "Invoices",
                "Payment records",
                "Emails/messages",
                "Photos",
                "Witness statements",
            ],
        }

        items = templates.get(
            matter_type.lower(),
            [
                "Documents",
                "Timeline",
                "Communications",
                "Evidence",
            ],
        )

        return "\n".join(f"- {x}" for x in items)


    def draft_small_claims_court_document(
        self,
        facts: str = Field(
            ...,
            description="Facts extracted ONLY from the affidavit"
        ),
        parties: str = Field(
            ...,
            description="Party names ONLY if stated in affidavit"
        ),
        relief_requested: str = Field(
            ...,
            description="Relief requested ONLY if stated in affidavit"
        ),
    ) -> str:
        """
        Drafts an Ontario Small Claims Court claim using ONLY affidavit facts.
        """

        return f"""
ONTARIO SMALL CLAIMS COURT

PARTIES

{parties}


CLAIM

The Plaintiff claims the following relief:

{relief_requested}


FACTS

The Plaintiff relies on the following facts contained in the affidavit:

{facts}


DOCUMENTS RELIED UPON

- Affidavit
- Documents specifically referenced in the affidavit


MISSING INFORMATION

Any information not contained in the affidavit must be completed before filing.

Examples:
- Court file number
- Party addresses
- Dates not provided
- Amounts not provided
- Additional supporting documents


IMPORTANT:

This draft contains ONLY facts provided in the affidavit.
No names, dates, amounts, judgments, orders, or legal conclusions should be added unless they appear in the affidavit.
"""
