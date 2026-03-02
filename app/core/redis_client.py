import redis

redis_client = redis.Redis(
    host="localhost",
    port=6380,  # NOT 6379
    decode_responses=True
)
