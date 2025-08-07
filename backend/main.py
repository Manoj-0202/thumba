from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import traceback
from api import upload_api, user_story_api, testcase_api
 
app = FastAPI(title="Requirement-to-Test Backend")
 
# Allow frontend origins (React)
origins = [
    "http://localhost:3000",
    "http://localhost:3001",
    # You can add deployment URLs here
    # "https://yourfrontend.com",
]
 
# Add CORS Middleware
 
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
 
# Global Exception Handler
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    print("\n❌ Unhandled Exception:")
    traceback.print_exc()
 
    headers = {
        "Access-Control-Allow-Origin": "*",  # Allow all origins during error
        "Access-Control-Allow-Credentials": "true",
    }
 
    return JSONResponse(
        status_code=500,
        content={"detail": str(exc)},
        headers=headers,
    )
 
# Include routers
app.include_router(upload_api.router)
app.include_router(user_story_api.router)
app.include_router(testcase_api.router)
 
# Run using: uvicorn main:app --reload
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)