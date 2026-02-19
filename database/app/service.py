from datetime import datetime, timedelta, timezone

import bcrypt
from jose import jwt

from app.repository import UserRepository
from app.schemas import LoginRequest, TokenResponse, UserCreate
from config import settings


class AuthService:
    def __init__(self, repository: UserRepository):
        self.repository = repository

    def register(self, user_data: UserCreate) -> dict:
        existing = self.repository.get_by_username(user_data.username)
        if existing:
            raise ValueError("Username already exists")

        hashed_password = bcrypt.hashpw(
            user_data.password.encode(), bcrypt.gensalt()
        ).decode()
        user = self.repository.create(user_data, hashed_password)
        return user

    def login(self, credentials: LoginRequest) -> TokenResponse:
        user = self.repository.get_by_username(credentials.username)
        if not user or not bcrypt.checkpw(
            credentials.password.encode(), user.hashed_password.encode()
        ):
            raise ValueError("Invalid username or password")

        claims = {
            "sub": str(user.id),
            "username": user.username,
            "flagsmith_identifier": user.flagsmith_identifier,
            "traits": {"beta_tester": user.is_beta_tester},
            "exp": datetime.now(timezone.utc) + timedelta(minutes=settings.jwt_expiry_minutes),
        }
        token = jwt.encode(claims, settings.jwt_secret, algorithm=settings.jwt_algorithm)
        return TokenResponse(access_token=token)
