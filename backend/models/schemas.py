from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field


class LoginRequest(BaseModel):
    username: str = Field(..., min_length=3, max_length=50)
    password: str = Field(..., min_length=6)


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    username: str


class UserResponse(BaseModel):
    id: int
    username: str
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True


class GenerateRequest(BaseModel):
    article: str = Field(..., min_length=50)
    save: bool = Field(True)


class SocialPosts(BaseModel):
    facebook: str = ""
    instagram: str = ""
    whatsapp: str = ""
    twitter: str = ""


class Tags(BaseModel):
    topic_tags: list[str] = []
    location_tags: list[str] = []
    person_tags: list[str] = []
    organization_tags: list[str] = []
    keywords: list[str] = []


class Category(BaseModel):
    category_en: str = ""
    category_te: str = ""


class GenerateResponse(BaseModel):
    article_id: Optional[int] = None
    short_summary: str
    detailed_summary: str
    key_points: list[str]
    highlights: list[str]
    headlines: list[str]
    social_posts: SocialPosts
    tags: Tags
    category: Category
    processing_time_ms: int


class ArticleListItem(BaseModel):
    id: int
    short_summary: Optional[str]
    category_en: Optional[str]
    category_te: Optional[str]
    word_count: int
    created_at: datetime

    class Config:
        from_attributes = True


class ArticleDetail(BaseModel):
    id: int
    original_article: str
    short_summary: Optional[str]
    detailed_summary: Optional[str]
    key_points: Optional[list[str]]
    highlights: Optional[list[str]]
    headlines: Optional[list[str]]
    social_posts: Optional[SocialPosts]
    tags: Optional[Tags]
    category_en: Optional[str]
    category_te: Optional[str]
    word_count: int
    processing_time_ms: Optional[int]
    created_at: datetime

    class Config:
        from_attributes = True


class DashboardStats(BaseModel):
    total_articles: int
    total_summaries: int
    categories_breakdown: dict[str, int]
    recent_articles: list[ArticleListItem]
