import string
import random
from sqlalchemy.orm import Session
from app.db.models import URL
from app.api.utils import encode_base62

def normalize_url(url: str):
    if not url.startswith(("http://", "https://")):
        return "https://" + url
    return url


def generate_short_code(length=6):
    chars = string.ascii_letters + string.digits
    return ''.join(random.choices(chars, k=length))


def create_short_url(db: Session, original_url: str, user_id: int | None = None):
    original_url = normalize_url(original_url)
    # Step 1: Insert without short_code
    db_url = URL(original_url=original_url, user_id=user_id)
    db.add(db_url)

    # Flush to get auto-generated ID without committing
    db.flush()
    # Deterministic short code
    db_url.short_code = encode_base62(db_url.id)
    db.commit()
    db.refresh(db_url)

    return db_url

def get_url(db: Session, short_code: str):
    return db.query(URL).filter(URL.short_code == short_code).first()
