from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import data
import uvicorn

app = FastAPI(title="DataInsight AI API", version="1.0.0")

# Allow CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(data.router)

@app.get("/")
async def root():
    return {"message": "Welcome to DataInsight AI API"}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
