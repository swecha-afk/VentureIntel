import logging
import os

from dotenv import load_dotenv
from supabase import create_client

load_dotenv()

logger = logging.getLogger("ventureintel.database")

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

supabase = None

if SUPABASE_URL and SUPABASE_KEY:
    try:
        supabase = create_client(SUPABASE_URL, SUPABASE_KEY)
        logger.info("Supabase client initialized successfully.")
    except Exception as e:
        logger.warning(f"Failed to initialize Supabase client: {e}")


def create_company(company_name: str):
    if not supabase:
        return None

    try:
        data = {
            "company_name": company_name
        }

        response = supabase.table("companies").insert(data).execute()

        if response.data:
            return response.data[0].get("id")

    except Exception as e:
        logger.error(f"Supabase create_company error: {e}")

    return None


def save_source(company_id, title: str, url: str, content: str):
    if not supabase or not company_id:
        return None

    try:
        data = {
            "company_id": company_id,
            "title": title,
            "url": url,
            "content": content,
        }

        response = supabase.table("sources").insert(data).execute()
        return response.data

    except Exception as e:
        logger.error(f"Supabase save_source error: {e}")

    return None


def update_company(company_id, company_info: dict):
    if not supabase or not company_id:
        return None

    try:
        data = {
            "company_name": company_info.get("company_name"),
            "description": company_info.get("description"),
            "industry": company_info.get("industry"),
            "founded": company_info.get("founded"),
            "headquarters": company_info.get("headquarters"),
            "founders": company_info.get("founders"),
            "ceo": company_info.get("ceo"),
            "employees": company_info.get("employees"),
            "products_and_services": company_info.get("products_and_services"),
            "business_model": company_info.get("business_model"),
            "funding": company_info.get("funding"),
            "revenue": company_info.get("revenue"),
            "competitors": company_info.get("competitors"),
            "mission": company_info.get("mission"),
            "recent_developments": company_info.get("recent_developments"),
            "sources": company_info.get("sources"),
        }

        response = (
            supabase
            .table("companies")
            .update(data)
            .eq("id", company_id)
            .execute()
        )

        return response.data

    except Exception as e:
        logger.error(f"Supabase update_company error: {e}")

    return None