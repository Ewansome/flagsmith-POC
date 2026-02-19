from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.controllers.feature_controller import router as feature_router

app = FastAPI(title="Flagsmith PoC")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(feature_router)
