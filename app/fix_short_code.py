from app.db.database import SessionLocal
from app.db.models import URL
from app.api.utils import encode_base62  # wherever your function is

def fix_short_codes():
    db = SessionLocal()
    try:
        urls = db.query(URL).all()

        for url in urls:
            correct_code = encode_base62(url.id)
            url.short_code = correct_code

        db.commit()
        print("✅ All short_codes fixed successfully!")

    except Exception as e:
        db.rollback()
        print("❌ Error:", e)

    finally:
        db.close()


if __name__ == "__main__":
    fix_short_codes()
