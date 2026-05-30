from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func

from models.database import get_db, Article
from models.schemas import DashboardStats, ArticleListItem
from services.auth_service import get_current_user

router = APIRouter(prefix="/api/dashboard", tags=["dashboard"])


@router.get("/stats", response_model=DashboardStats)
async def get_stats(
    db: AsyncSession = Depends(get_db),
    current_user=Depends(get_current_user),
):
    total_result = await db.execute(select(func.count(Article.id)))
    total_articles = total_result.scalar() or 0

    processed_result = await db.execute(
        select(func.count(Article.id)).where(Article.is_processed == True)
    )
    total_summaries = processed_result.scalar() or 0

    category_result = await db.execute(
        select(Article.category_en, func.count(Article.id))
        .where(Article.category_en != None)
        .group_by(Article.category_en)
    )
    categories_breakdown = {row[0]: row[1] for row in category_result.fetchall() if row[0]}

    recent_result = await db.execute(
        select(Article).order_by(Article.created_at.desc()).limit(5)
    )
    recent_articles = recent_result.scalars().all()

    return DashboardStats(
        total_articles=total_articles,
        total_summaries=total_summaries,
        categories_breakdown=categories_breakdown,
        recent_articles=recent_articles,
    )
