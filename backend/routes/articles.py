import json
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, delete

from models.database import get_db, Article
from models.schemas import GenerateRequest, GenerateResponse, ArticleDetail, ArticleListItem
from services.auth_service import get_current_user
from services.gemini_service import generate_summary

router = APIRouter(prefix="/api", tags=["articles"])


def _serialize(obj) -> str:
    return json.dumps(obj, ensure_ascii=False)


def _deserialize(text, default):
    if not text:
        return default
    try:
        return json.loads(text)
    except Exception:
        return default


@router.post("/generate-summary", response_model=GenerateResponse)
async def generate(
    request: GenerateRequest,
    db: AsyncSession = Depends(get_db),
    current_user=Depends(get_current_user),
):
    if not request.article.strip():
        raise HTTPException(status_code=400, detail="Article text cannot be empty")

    result = await generate_summary(request.article)

    article_id = None
    if request.save:
        word_count = len(request.article.split())
        article = Article(
            user_id=current_user.id,
            original_article=request.article,
            word_count=word_count,
            short_summary=result["short_summary"],
            detailed_summary=result["detailed_summary"],
            key_points=_serialize(result["key_points"]),
            highlights=_serialize(result["highlights"]),
            headlines=_serialize(result["headlines"]),
            social_posts=_serialize(result["social_posts"]),
            tags=_serialize(result["tags"]),
            category_en=result["category"].get("category_en", ""),
            category_te=result["category"].get("category_te", ""),
            is_processed=True,
            processing_time_ms=result["processing_time_ms"],
        )
        db.add(article)
        await db.commit()
        await db.refresh(article)
        article_id = article.id

    from models.schemas import SocialPosts, Tags, Category
    return GenerateResponse(
        article_id=article_id,
        short_summary=result["short_summary"],
        detailed_summary=result["detailed_summary"],
        key_points=result["key_points"],
        highlights=result["highlights"],
        headlines=result["headlines"],
        social_posts=SocialPosts(**result["social_posts"]) if isinstance(result["social_posts"], dict) else SocialPosts(),
        tags=Tags(**result["tags"]) if isinstance(result["tags"], dict) else Tags(),
        category=Category(**result["category"]) if isinstance(result["category"], dict) else Category(),
        processing_time_ms=result["processing_time_ms"],
    )


@router.get("/history", response_model=list[ArticleListItem])
async def get_history(
    db: AsyncSession = Depends(get_db),
    current_user=Depends(get_current_user),
):
    result = await db.execute(
        select(Article).order_by(Article.created_at.desc()).limit(100)
    )
    articles = result.scalars().all()
    return articles


@router.get("/article/{article_id}")
async def get_article(
    article_id: int,
    db: AsyncSession = Depends(get_db),
    current_user=Depends(get_current_user),
):
    result = await db.execute(select(Article).where(Article.id == article_id))
    article = result.scalar_one_or_none()
    if not article:
        raise HTTPException(status_code=404, detail="Article not found")

    from models.schemas import SocialPosts, Tags
    return {
        "id": article.id,
        "original_article": article.original_article,
        "short_summary": article.short_summary,
        "detailed_summary": article.detailed_summary,
        "key_points": _deserialize(article.key_points, []),
        "highlights": _deserialize(article.highlights, []),
        "headlines": _deserialize(article.headlines, []),
        "social_posts": _deserialize(article.social_posts, {}),
        "tags": _deserialize(article.tags, {}),
        "category_en": article.category_en,
        "category_te": article.category_te,
        "word_count": article.word_count,
        "processing_time_ms": article.processing_time_ms,
        "created_at": article.created_at,
    }


@router.delete("/article/{article_id}")
async def delete_article(
    article_id: int,
    db: AsyncSession = Depends(get_db),
    current_user=Depends(get_current_user),
):
    result = await db.execute(select(Article).where(Article.id == article_id))
    article = result.scalar_one_or_none()
    if not article:
        raise HTTPException(status_code=404, detail="Article not found")

    await db.execute(delete(Article).where(Article.id == article_id))
    await db.commit()
    return {"message": "Article deleted successfully"}
