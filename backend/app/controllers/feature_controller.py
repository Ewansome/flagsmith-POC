from fastapi import APIRouter, Depends

from app.auth import get_current_user
from app.services import flagsmith_service

router = APIRouter(prefix="/api")


@router.get("/features")
def get_features(user: dict = Depends(get_current_user)):
    features = flagsmith_service.get_features_for_identity(
        identifier=user["flagsmith_identifier"],
        traits=user["traits"],
    )
    return {"features": features}
