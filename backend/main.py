import sys
import asyncio

# IMPORTANT: Playwright/Crawl4AI on Windows needs ProactorEventLoop
if sys.platform == "win32":
    asyncio.set_event_loop_policy(
        asyncio.WindowsProactorEventLoopPolicy()
    )

from datetime import datetime, timezone
import logging
import os
from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from database import create_company, save_source, update_company
from extractor import extract_company_information
from scraper import scrape_sources_concurrently
from search import search_company

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("ventureintel.api")

app = FastAPI(
    title="VentureIntel API",
    description="Automated Venture Capital & Company Research Engine",
    version="1.0.0",
)

# Configure CORS
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

frontend_url = os.getenv("FRONTEND_URL")
if frontend_url:
    # Support comma separated frontend URLs
    for url in frontend_url.split(","):
        cleaned = url.strip()
        if cleaned and cleaned not in origins:
            origins.append(cleaned)

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class AnalyzeRequest(BaseModel):
    company_name: str = Field(..., min_length=1, max_length=100, description="Name of company to research")


@app.get("/health", status_code=status.HTTP_200_OK)
async def health_check():
    return {
        "status": "ok",
        "service": "ventureintel-api",
    }


@app.post("/analyze")
async def analyze(request: AnalyzeRequest):
    company_name = request.company_name.strip()
    if not company_name:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Company name cannot be empty.",
        )

    logger.info(f"Starting research pipeline for company: {company_name}")

    # 1. Create DB company entry (if Supabase configured)
    company_id = create_company(company_name)

    # 2. Search web using Tavily
    try:
        search_results = search_company(company_name)
    except Exception as e:
        logger.error(f"Search failure: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Web search engine encountered an error: {str(e)}",
        )

    if not search_results:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"No public web sources were found for '{company_name}'.",
        )

    # 3. Scrape discovered sources concurrently
    try:
        scraped_sources = await scrape_sources_concurrently(search_results, max_concurrency=5)
    except Exception as e:
        logger.error(f"Scrape failure: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Web intelligence scraper encountered an error: {str(e)}",
        )

    if not scraped_sources:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=f"Discovered web sources for '{company_name}' could not be accessed or extracted.",
        )

    # 4. Save scraped sources to DB (optional)
    if company_id:
        for source in scraped_sources:
            save_source(company_id, source["title"], source["url"], source["content"])

    # 5. Extract company intelligence with Mistral LLM
    try:
    
        intelligence = extract_company_information(
            company_name,
            scraped_sources
        )
    
    except Exception as e:
    
        logger.exception(
            "Extraction failure"
        )
    
        error_message = str(e)
    
        raise HTTPException(
            status_code=500,
            detail=(
                "Intelligence extraction engine "
                f"encountered an error: {error_message}"
            )
        )    

    # Attach timestamp
    intelligence["last_researched"] = datetime.now(timezone.utc).isoformat()

    # 6. Save final analysis to DB (optional)
    if company_id:
        update_company(company_id, intelligence)

    logger.info(f"Successfully completed research for: {company_name}")
    return intelligence


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
