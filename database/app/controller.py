from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.repository import UserRepository
from app.schemas import LoginRequest, TokenResponse, UserCreate, UserResponse
from app.service import AuthService
from database import get_db

router = APIRouter(prefix="/auth", tags=["auth"])


def get_auth_service(db: Session = Depends(get_db)) -> AuthService:
    repository = UserRepository(db)
    return AuthService(repository)


@router.post("/register", response_model=UserResponse, status_code=201)
def register(user: UserCreate, service: AuthService = Depends(get_auth_service)):
    try:
        return service.register(user)
    except ValueError as e:
        raise HTTPException(status_code=409, detail=str(e))


@router.post("/login", response_model=TokenResponse)
def login(credentials: LoginRequest, service: AuthService = Depends(get_auth_service)):
    try:
        return service.login(credentials)
    except ValueError as e:
        raise HTTPException(status_code=401, detail=str(e))
