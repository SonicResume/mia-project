import fitz


def extract_pdf(file_path):
    doc = fitz.open(file_path)

    pages = []

    for page_number, page in enumerate(doc, start=1):

        text = page.get_text()

        fields = []

        widgets = list(page.widgets() or [])

        for widget in widgets:
            value = widget.field_value

            fields.append({
                "name": widget.field_name,
                "value": value.strip() if value else ""
            })


        pages.append({
            "page": page_number,
            "text": text,
            "fields": fields
        })

    return pages



def full_text(file_path):

    pages = extract_pdf(file_path)

    output = []

    for page in pages:

        output.append(
            f"PAGE {page['page']}\n{page['text']}"
        )


        filled = [
            f"{x['name']}: {x['value']}"
            for x in page["fields"]
            if x["value"]
        ]


        if filled:

            output.append(
                "\n--- FORM FIELDS ---\n" +
                "\n".join(filled)
            )


    return "\n\n".join(output)



def extract_fields(file_path):

    pages = extract_pdf(file_path)

    fields = {}

    for page in pages:

        for field in page["fields"]:

            name = field["name"]
            value = field["value"]

            if value:
                fields[name] = value


    return fields
