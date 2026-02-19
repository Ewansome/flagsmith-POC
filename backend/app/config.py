import os
from pathlib import Path

from dotenv import load_dotenv

# Load .env from the project root (one level above backend/)
load_dotenv(Path(__file__).resolve().parents[2] / ".env")

CLIENT_SIDE_SDK = os.environ["CLIENT_SIDE_SDK"]
EDGE_PROXY_URL = "http://localhost:8080/api/v1/"
