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


def send_password_reset_request(to_email: str, user_name: str, user_email: str):
    send_email(
        to_email,
        "Password Reset Request",
        f"""
A password reset request was received.

User Name:
{user_name}

User Email:
{user_email}

Please create a new password for this user.
""",
    )
