from fastapi import APIRouter

router = APIRouter(
    prefix="/charts",
    tags=["Charts"]
)


@router.get("/")
async def charts_home():
    return {
        "message": "Charts API is working"
    }