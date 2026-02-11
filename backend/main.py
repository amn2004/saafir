from __future__ import annotations

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers import businesses, classification, receipts, prediction, compliance


def create_app() -> FastAPI:
    app = FastAPI(
        title="Saafir – Municipal Waste Compliance & Prevention API",
        version="0.1.0",
        description=(
            "Hackathon-ready prototype API for municipal waste service "
            "contracts, AI-assisted tiering, and compliance auditing."
        ),
    )

    # Allow local Next.js frontend
    origins = [
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ]

    app.add_middleware(
        CORSMiddleware,
        allow_origins=origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    app.include_router(businesses.router, prefix="/api")
    app.include_router(classification.router, prefix="/api")
    app.include_router(receipts.router, prefix="/api")
    app.include_router(prediction.router, prefix="/api")
    app.include_router(compliance.router, prefix="/api")

    @app.get("/")
    def healthcheck() -> dict:
        return {"status": "ok", "service": "saafir-backend"}

    return app


app = create_app()

