from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.services import flagsmith_service

router = APIRouter(prefix="/api")

USERS = {
    "beta_user": {
        "display_name": "Beta User",
        "identifier": "beta_user",
        "traits": {"beta_tester": True},
    },
    "normal_user": {
        "display_name": "Normal User",
        "identifier": "normal_user",
        "traits": {"beta_tester": False},
    },
}


class LoginRequest(BaseModel):
    user_id: str


@router.post("/login")
def login(body: LoginRequest):
    user = USERS.get(body.user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return {"user_id": body.user_id, "display_name": user["display_name"]}


@router.get("/features")
def get_features(user_id: str):
    user = USERS.get(user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    features = flagsmith_service.get_features_for_identity(
        identifier=user["identifier"],
        traits=user["traits"],
    )
    return {"features": features}
