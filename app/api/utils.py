import string
import logging
BASE62 = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
def encode_base62(num: int) -> str:
    if num == 0:
        return BASE62[0]

    arr = []
    base = len(BASE62)
    logging.info(f"Base 62 log {base}")
    while num:
        rem = num % base
        num //= base
        arr.append(BASE62[rem])

    arr.reverse()
    return ''.join(arr)
