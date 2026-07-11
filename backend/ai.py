import os
import pandas as pd

from dotenv import load_dotenv
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from sqlalchemy import text
from openai import OpenAI

from backend.database import engine

load_dotenv()

client = OpenAI(
    api_key=os.getenv("GROQ_API_KEY"),
    base_url="https://api.groq.com/openai/v1"
)

router = APIRouter()


class Question(BaseModel):
    question: str


def get_schema():
    """Returns the schema of all tables in the SQLite database."""
    with engine.connect() as conn:
        tables = conn.execute(
            text("SELECT name FROM sqlite_master WHERE type='table';")
        ).fetchall()

        schema = ""

        for table in tables:
            table_name = table[0]

            columns = conn.execute(
                text(f"PRAGMA table_info({table_name});")
            ).fetchall()

            schema += f"\nTable: {table_name}\n"

            for col in columns:
                schema += f"- {col[1]} ({col[2]})\n"

        return schema


@router.post("/ask")
def ask_ai(data: Question):

    try:

        schema = get_schema()

        prompt = f"""
You are an expert SQL assistant.

Database schema:

{schema}

Rules:
1. Return ONLY SQL.
2. Do not explain.
3. No markdown.
4. Use SQLite syntax.
5. Never wrap SQL inside ```.

Question:

{data.question}
"""

        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ]
        )

        sql = response.choices[0].message.content.strip()

        with engine.connect() as conn:
            df = pd.read_sql(text(sql), conn)

        return {
            "generated_sql": sql,
            "rows": df.to_dict(orient="records"),
            "count": len(df)
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))