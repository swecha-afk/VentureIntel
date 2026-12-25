import os

from dotenv import load_dotenv
from tavily import TavilyClient


load_dotenv()

API_KEY = os.getenv("TAVILY_API_KEY")

if not API_KEY:
    raise ValueError("TAVILY_API_KEY not found in .env file")

client = TavilyClient(api_key=API_KEY)


def search_company(company_name):

    response = client.search(
        query=f"{company_name} company",
        search_depth="advanced",
        max_results=6,
        include_answer=False
    )

    results = response.get("results", [])

    # Remove duplicate URLs
    unique_results = []
    seen_urls = set()

    for result in results:

        url = result.get("url")

        if url and url not in seen_urls:
            seen_urls.add(url)
            unique_results.append(result)

    return unique_results