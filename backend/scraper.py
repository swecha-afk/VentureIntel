import asyncio
import re
from typing import Optional

import httpx
from bs4 import BeautifulSoup


# Keep this low for Render Free
MAX_SOURCES = 10

# Prevent huge pages from consuming RAM
MAX_CONTENT_CHARS = 20000

# Only 2 requests at a time
MAX_CONCURRENCY = 2

USER_AGENT = (
    "Mozilla/5.0 (X11; Linux x86_64) "
    "AppleWebKit/537.36 (KHTML, like Gecko) "
    "Chrome/131.0.0.0 Safari/537.36"
)


def clean_text(text: str) -> str:
    """Clean extracted webpage text."""

    # Normalize whitespace
    text = re.sub(r"\s+", " ", text)

    # Remove excessive whitespace
    text = text.strip()

    # Hard limit to protect Render RAM
    if len(text) > MAX_CONTENT_CHARS:
        text = text[:MAX_CONTENT_CHARS]

    return text


async def scrape_url(
    client: httpx.AsyncClient,
    url: str
):
    """
    Lightweight webpage scraper.

    Does NOT launch Chromium / Playwright.
    This keeps memory usage low enough for Render Free.
    """

    try:

        response = await client.get(
            url,
            follow_redirects=True,
            timeout=15.0,
            headers={
                "User-Agent": USER_AGENT,
                "Accept": (
                    "text/html,application/xhtml+xml,"
                    "application/xml;q=0.9,*/*;q=0.8"
                ),
                "Accept-Language": "en-US,en;q=0.9",
            },
        )

        # Don't process huge/non-HTML responses
        content_type = response.headers.get(
            "content-type",
            ""
        ).lower()

        if response.status_code != 200:

            return {
                "success": False,
                "content": "",
                "error": f"HTTP {response.status_code}"
            }

        if "text/html" not in content_type:

            return {
                "success": False,
                "content": "",
                "error": "Response is not HTML"
            }

        html = response.text

        if not html:

            return {
                "success": False,
                "content": "",
                "error": "Empty response"
            }

        # Parse HTML without a browser
        soup = BeautifulSoup(
            html,
            "html.parser"
        )

        # Remove elements that don't contain useful research text
        for element in soup([
            "script",
            "style",
            "noscript",
            "svg",
            "nav",
            "footer",
            "header",
            "form",
            "iframe",
        ]):
            element.decompose()

        # Prefer main/article content when available
        main = (
            soup.find("main")
            or soup.find("article")
            or soup.body
            or soup
        )

        text = main.get_text(
            separator=" ",
            strip=True
        )

        text = clean_text(text)

        if len(text) < 200:

            return {
                "success": False,
                "content": "",
                "error": "Page returned little or no useful content"
            }

        return {
            "success": True,
            "content": text,
            "error": None
        }

    except httpx.TimeoutException:

        return {
            "success": False,
            "content": "",
            "error": "Request timed out"
        }

    except Exception as e:

        return {
            "success": False,
            "content": "",
            "error": str(e)
        }


async def scrape_sources_concurrently(
    unique_results,
    max_concurrency=MAX_CONCURRENCY
):
    """
    Scrape research sources without Chromium.

    Designed for Render Free's 512 MB RAM limit.
    """

    if not unique_results:
        return []

    # Never scrape more than 5 sources
    results_to_scrape = unique_results[:MAX_SOURCES]

    # Never allow caller to accidentally increase concurrency
    concurrency = min(
        max_concurrency,
        MAX_CONCURRENCY
    )

    semaphore = asyncio.Semaphore(concurrency)

    limits = httpx.Limits(
        max_connections=concurrency,
        max_keepalive_connections=concurrency,
    )

    timeout = httpx.Timeout(
        connect=10.0,
        read=15.0,
        write=10.0,
        pool=10.0,
    )

    async with httpx.AsyncClient(
        limits=limits,
        timeout=timeout,
        follow_redirects=True,
    ) as client:

        async def fetch_item(item):

            async with semaphore:

                url = item.get("url")

                title = item.get(
                    "title",
                    "Source Document"
                )

                if not url:
                    return None

                page = await scrape_url(
                    client,
                    url
                )

                if page["success"]:

                    return {
                        "title": title,
                        "url": url,
                        "success": True,
                        "content": page["content"],
                        "error": None,
                    }

                return {
                    "title": title,
                    "url": url,
                    "success": False,
                    "content": "",
                    "error": page["error"],
                }

        tasks = [
            fetch_item(item)
            for item in results_to_scrape
        ]

        outcomes = await asyncio.gather(
            *tasks,
            return_exceptions=True
        )

        successful_sources = []

        for outcome in outcomes:

            if (
                isinstance(outcome, dict)
                and outcome.get("success")
                and outcome.get("content")
            ):

                successful_sources.append({
                    "title": outcome["title"],
                    "url": outcome["url"],
                    "content": outcome["content"],
                })

        return successful_sources


def scrape(url):
    """
    Synchronous wrapper for compatibility
    with existing code.
    """

    async def _single():

        limits = httpx.Limits(
            max_connections=1,
            max_keepalive_connections=1,
        )

        timeout = httpx.Timeout(
            connect=10.0,
            read=15.0,
            write=10.0,
            pool=10.0,
        )

        async with httpx.AsyncClient(
            limits=limits,
            timeout=timeout,
            follow_redirects=True,
        ) as client:

            return await scrape_url(
                client,
                url
            )

    return asyncio.run(_single())
