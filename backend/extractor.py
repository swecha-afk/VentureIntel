import os
import json

from dotenv import load_dotenv
from mistralai.client import Mistral


load_dotenv()

API_KEY = os.getenv("MISTRAL_API_KEY")

if not API_KEY:
    raise ValueError(
        "MISTRAL_API_KEY not found in .env"
    )

client = Mistral(api_key=API_KEY)


MAX_SOURCES = 5
MAX_CHARS_PER_SOURCE = 4000


def extract_company_information(
    company_name,
    sources
):

    combined_text = ""

    selected_sources = sources[:MAX_SOURCES]

    print(
        f"Sending {len(selected_sources)} "
        f"sources to Mistral..."
    )

    for source in selected_sources:

        title = source.get(
            "title",
            "Untitled Source"
        )

        url = source.get(
            "url",
            ""
        )

        content = source.get(
            "content",
            ""
        )

        # IMPORTANT:
        # Don't send entire web pages to Mistral.
        content = content[
            :MAX_CHARS_PER_SOURCE
        ]

        combined_text += f"""
SOURCE:
Title: {title}
URL: {url}

CONTENT:
{content}

--------------------------------------------------
"""

    prompt = f"""
You are a company research analyst.

Analyze the following information about:

COMPANY: {company_name}

Return ONLY a JSON object.

The JSON must have exactly these fields:

{{
    "company_name": "",
    "description": "",
    "industry": "",
    "founded": "",
    "headquarters": "",
    "founders": [],
    "ceo": "",
    "employees": "",
    "products_and_services": [],
    "business_model": "",
    "funding": "",
    "revenue": "",
    "competitors": [],
    "mission": "",
    "recent_developments": [],
    "sources": []
}}

Rules:

- Use ONLY information from the provided sources.
- Do NOT invent information.
- If information is unavailable, use null.
- Prefer official company sources when available.
- Prefer financial sources for financial information.
- Keep the information concise.
- sources must contain URLs.
- Return valid JSON only.
- CRITICAL: "company_name" must be ONLY the official concise company name (e.g. "Strip"), NOT a long sentence or parenthetical explanation.
- CRITICAL: Do NOT use markdown asterisks (**) or formatting tags inside JSON text fields. All strings must be clean plain text.

SCRAPED INFORMATION:

{combined_text}
"""

    try:

        response = client.chat.complete(

            model="ministral-3b-2512",

            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ],

            temperature=0,

            response_format={
                "type": "json_object"
            }
        )

        text = response.choices[
            0
        ].message.content

        return json.loads(text)

    except Exception as e:

        print(
            f"Mistral extraction error: {e}"
        )

        raise