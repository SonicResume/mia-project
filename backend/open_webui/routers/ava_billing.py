import os
import json
from urllib.request import Request, build_opener, HTTPRedirectHandler
from urllib.parse import urlsplit
from urllib.error import HTTPError, URLError

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from open_webui.utils.auth import get_verified_user

router = APIRouter()

BILLING_URL = "https://billing-service-qorj.onrender.com/ava/v1"


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None


class CheckoutForm(BaseModel):
    plan: str


def billing_request(endpoint, payload):
    secret = os.getenv("AVA_BILLING_SECRET", "")

    if len(secret) < 32:
        raise HTTPException(503, "Billing is not configured")

    request = Request(
        BILLING_URL + "/" + endpoint,
        data=json.dumps(payload).encode(),
        headers={
            "Content-Type": "application/json",
            "X-AVA-Billing-Key": secret,
        },
        method="POST",
    )

    try:
        with build_opener(NoRedirect()).open(request, timeout=30) as response:
            return json.loads(response.read())
    except HTTPError as exc:
        if exc.code == 402:
            raise HTTPException(402, "Your 10 free messages are used. Please upgrade.")
        if exc.code == 409:
            raise HTTPException(409, "Check your existing payment")
        raise HTTPException(503, "Billing is temporarily unavailable")
    except (URLError, TimeoutError, ValueError):
        raise HTTPException(503, "Billing is temporarily unavailable")


@router.get("/status")
def status(user=Depends(get_verified_user)):
    return billing_request("status", {"user_id": user.id})


@router.post("/checkout")
def checkout(form: CheckoutForm, user=Depends(get_verified_user)):
    if form.plan not in ("day", "monthly", "annual"):
        raise HTTPException(400, "Invalid pricing plan")

    result = billing_request("checkout", {
        "user_id": user.id,
        "email": user.email,
        "plan": form.plan,
    })

    url = result.get("url", "")
    parsed = urlsplit(url)

    if parsed.scheme != "https" or parsed.hostname != "checkout.stripe.com":
        raise HTTPException(502, "Invalid checkout address")

    return {"url": url}


def enforce_ava_access(user=Depends(get_verified_user)):
    if os.getenv("AVA_ACCESS_ENFORCED") != "1":
        return

    if user.role == "admin":
        return

    result = billing_request(
        "consume",
        {"user_id": user.id}
    )

    if result.get("allowed") is not True:
        raise HTTPException(402, "AVA membership required")


@router.post("/cancel")
def cancel(user=Depends(get_verified_user)):
    return billing_request(
        "cancel",
        {"user_id": user.id}
    )
