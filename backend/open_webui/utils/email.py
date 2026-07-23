import os
import smtplib
from email.message import EmailMessage


def send_email(to_email: str, subject: str, body: str):
    host = os.getenv("SMTP_HOST")
    port = int(os.getenv("SMTP_PORT", "587"))
    username = os.getenv("SMTP_USERNAME")
    password = os.getenv("SMTP_PASSWORD")
    from_email = os.getenv("SMTP_FROM_EMAIL", username)
    from_name = os.getenv("SMTP_FROM_NAME", "Legal Assistant")

    msg = EmailMessage()
    msg["Subject"] = subject
    msg["From"] = f"{from_name} <{from_email}>"
    msg["To"] = to_email
    msg.set_content(body)

    with smtplib.SMTP(host, port) as server:
        server.starttls()
        server.login(username, password)
        server.send_message(msg)


def send_reset_email(to_email: str, reset_link: str):
    send_email(
        to_email,
        "Password Reset",
        f"""
You requested a password reset.

Reset link:

{reset_link}

If you did not request this, ignore this email.
""",
    )
