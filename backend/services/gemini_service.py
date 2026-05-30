import json
import time
import re
import asyncio
import pydantic
from google import genai
from google.genai import types
from fastapi import HTTPException

from config import get_settings
from prompts import build_combined_prompt

settings = get_settings()
client = None


class SocialPostsSchema(pydantic.BaseModel):
    facebook: str = ""
    instagram: str = ""
    whatsapp: str = ""
    twitter: str = ""


class TagsSchema(pydantic.BaseModel):
    topic_tags: list[str] = []
    location_tags: list[str] = []
    person_tags: list[str] = []
    organization_tags: list[str] = []
    keywords: list[str] = []


class CategorySchema(pydantic.BaseModel):
    category_en: str = ""
    category_te: str = ""


class SummarizationResponseSchema(pydantic.BaseModel):
    short_summary: str = ""
    detailed_summary: str = ""
    key_points: list[str] = []
    highlights: list[str] = []
    headlines: list[str] = []
    social_posts: SocialPostsSchema = pydantic.Field(default_factory=SocialPostsSchema)
    tags: TagsSchema = pydantic.Field(default_factory=TagsSchema)
    category: CategorySchema = pydantic.Field(default_factory=CategorySchema)


def _get_client():
    global client
    if client is None:
        if not settings.GEMINI_API_KEY:
            raise HTTPException(status_code=500, detail="Gemini API key not configured")
        client = genai.Client(api_key=settings.GEMINI_API_KEY)
    return client


def _clean_json_response(text: str) -> str:
    text = text.strip()
    text = re.sub(r"^```json\s*", "", text)
    text = re.sub(r"^```\s*", "", text)
    text = re.sub(r"\s*```$", "", text)
    return text.strip()


async def generate_summary(article: str) -> dict:
    c = _get_client()
    prompt = build_combined_prompt(article)
    start_time = time.time()

    max_retries = 2
    retry_delay = 5

    for attempt in range(max_retries):
        try:
            response = await c.aio.models.generate_content(
                model=settings.GEMINI_MODEL,
                contents=prompt,
                config=types.GenerateContentConfig(
                    temperature=0.3,
                    top_p=0.8,
                    max_output_tokens=4096,
                    response_mime_type="application/json",
                    response_schema=SummarizationResponseSchema,
                ),
            )
            break
        except Exception as e:
            error_str = str(e)
            if "429" in error_str and attempt < max_retries - 1:
                match = re.search(r"retry in (\d+(?:\.\d+)?)s", error_str)
                delay = float(match.group(1)) + 1 if match else retry_delay
                await asyncio.sleep(delay)
                retry_delay *= 2
            else:
                if "429" in error_str:
                    detail = "The Gemini API rate limit has been exceeded. Please wait a moment and try again."
                else:
                    detail = f"Gemini API error: {error_str}"
                raise HTTPException(status_code=502, detail=detail)

    processing_time_ms = int((time.time() - start_time) * 1000)
    raw_text = response.text
    cleaned = _clean_json_response(raw_text)

    try:
        data = json.loads(cleaned)
    except json.JSONDecodeError as jde:
        print(f"[ERROR] JSON decode error: {jde}")
        print(f"[ERROR] Raw AI response text:\n{raw_text}")
        print(f"[ERROR] Cleaned text:\n{cleaned}")
        raise HTTPException(
            status_code=502,
            detail=f"Failed to parse AI response. Error: {jde}. Raw length: {len(raw_text)}"
        )

    return {
        "short_summary": data.get("short_summary", ""),
        "detailed_summary": data.get("detailed_summary", ""),
        "key_points": data.get("key_points", []),
        "highlights": data.get("highlights", []),
        "headlines": data.get("headlines", []),
        "social_posts": data.get("social_posts", {}),
        "tags": data.get("tags", {}),
        "category": data.get("category", {}),
        "processing_time_ms": processing_time_ms,
    }

