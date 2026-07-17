import torch
from transformers import AutoTokenizer, AutoModelForSequenceClassification
from fastapi import FastAPI
from pydantic import BaseModel
import uvicorn

checkpointDirectory = "models/safetyModels/checkpoint-1125"
tokenizerIdentifier = "answerdotai/ModernBERT-base"

tokenizerInstance = AutoTokenizer.from_pretrained(tokenizerIdentifier)
modelInstance = AutoModelForSequenceClassification.from_pretrained(checkpointDirectory)
modelInstance.eval()


app = FastAPI(title="Safety Backend")

class messageRequest(BaseModel):
    userId: str
    prompt: str

@app.post("/api/message")
async def handleMessageRequest(request: messageRequest):
    tokenizedMessage = tokenizerInstance(request.prompt, return_tensors='pt', truncation=True, max_length=8192)
    with torch.no_grad():
        modelOutput = modelInstance(**tokenizedMessage)
    probabilityScore = torch.sigmoid(modelOutput.logits)
    return {"userId" : request.userId, "prompt": request.prompt, "safetyScore": probabilityScore.tolist()[0]}

if __name__ == "__main__":
    uvicorn.run("safetyModel:app", host="127.0.0.1", port=8001, reload=True)