import os
from pathlib import Path

from dotenv import load_dotenv

load_dotenv(Path(__file__).resolve().parents[1] / ".env")

CLIENT_SIDE_SDK = os.environ["CLIENT_SIDE_SDK"]
EDGE_PROXY_URL = "http://localhost:8080/api/v1/"
JWT_SECRET = os.environ["JWT_SECRET"]
JWT_ALGORITHM = os.environ.get("JWT_ALGORITHM", "HS256")
