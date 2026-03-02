from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import RedirectResponse
from sqlalchemy.orm import Session

from app.db.database import SessionLocal
from app.schemas.url import URLCreate, URLResponse
from app.services import url_service
from app.db.models import URL
from app.core.redis_client import redis_client
from app.core.rate_limiter import rate_limit
from app.core.auth import get_current_user
from app.db import models

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/shorten", response_model=URLResponse)
def shorten_url(payload: URLCreate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user), _: None = Depends(rate_limit)):
    print(f"URL Shortner route called by user: {current_user.username}")
    db_url = url_service.create_short_url(db, payload.original_url, user_id=current_user.id)
    return {"short_url": f"http://localhost:8005/{db_url.short_code}"}


@router.get("/{short_code}")
def redirect_url(short_code: str, db: Session = Depends(get_db), _: None = Depends(rate_limit)):
    cache_key = f"url:{short_code}"
    click_key = f"clicks:{short_code}"

    cached_url = redis_client.get(cache_key)

    if cached_url:
        print("Served from Redis")
        redis_client.incr(click_key)
        redis_client.expire(click_key, 3600)
        return RedirectResponse(cached_url,status_code=301)

    # 2️⃣ If not found in cache → check DB
    url = db.query(URL).filter(URL.short_code == short_code).first()

    if not url:
        raise HTTPException(status_code=404, detail="Not found")

    # 3️⃣ Store in Redis with TTL (1 hour)
    redis_client.setex(cache_key, 3600, url.original_url)

    # 4️⃣ Increment click in Redis
    redis_client.incr(click_key)
    redis_client.expire(click_key, 3600)
    print("Served from DB")
    return RedirectResponse(url.original_url,status_code=301)
