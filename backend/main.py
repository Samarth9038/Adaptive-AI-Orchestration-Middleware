from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="AI Orchestrator")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class chatRequest(BaseModel):
    userId: str
    msg: str

class parameterSetter(BaseModel):
    api: str
    parameters: dict

async def getDatabaseSession():
    yield None

@app.post("/api/chat")
async def handleChat(request: chatRequest, db=Depends(getDatabaseSession)):
    print(request.msg, request.userId)
    return {"status":"ready_for_development", "userId":request.userId}


@app.post("/api/setup")
async def handleChat(request: parameterSetter, db=Depends(getDatabaseSession)):
    print(request.api, request.parameters)
    return {"status":"ready_for_development", "userId":request.parameters}