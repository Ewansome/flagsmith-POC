from sqlalchemy.orm import Session

from app.models import User
from app.schemas import UserCreate


class UserRepository:
    def __init__(self, db: Session):
        self.db = db

    def get_by_username(self, username: str) -> User | None:
        return self.db.query(User).filter(User.username == username).first()

    def get_by_id(self, user_id: int) -> User | None:
        return self.db.query(User).filter(User.id == user_id).first()

    def create(self, user_data: UserCreate, hashed_password: str) -> User:
        user = User(
            username=user_data.username,
            hashed_password=hashed_password,
            flagsmith_identifier=user_data.flagsmith_identifier,
            is_beta_tester=user_data.is_beta_tester,
        )
        self.db.add(user)
        self.db.commit()
        self.db.refresh(user)
        return user
