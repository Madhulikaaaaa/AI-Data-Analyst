from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.upload import router as upload_router
from backend.query import router as query_router
from backend.ai import router as ai_router

app = FastAPI(
    title="AI Data Analyst",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(upload_router)
app.include_router(query_router)
app.include_router(ai_router)

@app.get("/")
def home():
    return {
        "message": "AI Data Analyst Backend Running"
    }