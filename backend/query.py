import pandas as pd
from sqlalchemy import text
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from backend.database import engine

router = APIRouter()


class SQLQuery(BaseModel):
    sql: str


@router.post("/query")
def run_query(query: SQLQuery):
    try:
        with engine.connect() as conn:
            df = pd.read_sql(text(query.sql), conn)

        return {
            "rows": df.to_dict(orient="records"),
            "count": len(df)
        }

    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=str(e)
        )