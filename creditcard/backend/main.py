from fastapi import FastAPI, UploadFile, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import shutil
import os

from utils.pdf_reader import extract_text
from utils.provider_detector import detect_provider

from parser.chase import parse_chase
from parser.amex import parse_amex
from parser.citi import parse_citi
from parser.capitalone import parse_capitalone
from parser.discover import parse_discover

app = FastAPI()

# ✅ REQUIRED FOR FRONTEND → BACKEND
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ HEALTH CHECK (OPTIONAL BUT GOOD)
@app.get("/")
def health():
    return {"status": "Backend running"}

# 🔥 ADD / REPLACE THIS FUNCTION HERE
@app.post("/parse")
async def parse_statement(
    provider: str = Form(...),
    file: UploadFile = Form(...)
):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files allowed")

    path = f"/tmp/{file.filename}"
    with open(path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    text = extract_text(path)

    # 🔥 Detect provider from PDF text
    detected_provider = detect_provider(text)

    if detected_provider == "unknown":
        raise HTTPException(
            status_code=400,
            detail="Unable to detect credit card provider from PDF"
        )

    if detected_provider != provider:
        raise HTTPException(
            status_code=400,
            detail=f"Uploaded PDF is a {detected_provider.upper()} statement, "
                   f"but you selected {provider.upper()}"
        )

    parsers = {
        "chase": parse_chase,
        "amex": parse_amex,
        "citi": parse_citi,
        "capitalone": parse_capitalone,
        "discover": parse_discover
    }

    result = parsers[provider](text)

    # 🧹 Cleanup
    if os.path.exists(path):
        os.remove(path)

    return result
