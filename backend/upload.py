import os
import pandas as pd

from fastapi import APIRouter, UploadFile, File, HTTPException

from backend.database import engine

router = APIRouter()

UPLOAD_FOLDER = "uploads"

os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs("database", exist_ok=True)


@router.post("/upload")
async def upload_csv(file: UploadFile = File(...)):
    try:
        filename = file.filename

        if not (filename.endswith(".csv") or filename.endswith(".xlsx")):
            raise HTTPException(
                status_code=400,
                detail="Only CSV and Excel files are allowed."
            )

        filepath = os.path.join(UPLOAD_FOLDER, filename)

        with open(filepath, "wb") as f:
            f.write(await file.read())

        if filename.endswith(".csv"):
            df = pd.read_csv(filepath)
        else:
            df = pd.read_excel(filepath)

        table_name = os.path.splitext(filename)[0]

        df.to_sql(
            table_name,
            engine,
            if_exists="replace",
            index=False
        )

        return {
            "message": "Upload successful!",
            "table_name": table_name,
            "rows": len(df),
            "columns": list(df.columns)
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))