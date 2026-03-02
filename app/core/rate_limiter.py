from fastapi import Request, HTTPException
from app.core.redis_client import redis_client

RATE_LIMIT = 22  # requests
WINDOW = 60      # seconds


def rate_limit(request: Request):

    ip = request.client.host
    key = f"rate:{ip}"

    current = redis_client.incr(key)

    if current == 1:
        redis_client.expire(key, WINDOW)

    if current > RATE_LIMIT:
        raise HTTPException(
            status_code=429,
            detail="Too many requests. Try again later."
        )
