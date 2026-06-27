from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()


class AnalyzeRequest(BaseModel):
    quote_id: str


@app.post("/analyze")
async def analyze(request: AnalyzeRequest):
    return {
        "risk": "Medium",
        "missing_items": ["Structural drawings", "Load requirements"],
        "confidence": 91,
    }
