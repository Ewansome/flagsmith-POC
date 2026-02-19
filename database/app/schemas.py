from pydantic import BaseModel


class UserCreate(BaseModel):
    username: str
    password: str
    flagsmith_identifier: str
    is_beta_tester: bool = False


class UserResponse(BaseModel):
    id: int
    username: str
    flagsmith_identifier: str
    is_beta_tester: bool

    model_config = {"from_attributes": True}


class LoginRequest(BaseModel):
    username: str
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
