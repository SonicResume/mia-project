DOCUMENT_PROFILES = {

    "Affidavit": {
        "fields": [
            "deponent",
            "commissioner",
            "sworn_date",
            "facts",
            "exhibits"
        ]
    },

    "Small Claims Court Plaintiff Claim": {
        "fields": [
            "plaintiff",
            "defendant",
            "claim_amount",
            "cause_of_action",
            "facts",
            "documents",
            "relief_requested"
        ]
    },

    "LTB Application": {
        "fields": [
            "landlord",
            "tenant",
            "rental_address",
            "application_type",
            "evidence",
            "relief_requested"
        ]
    }
}


def get_profile(document_type):
    return DOCUMENT_PROFILES.get(
        document_type,
        {"fields":[]}
    )
