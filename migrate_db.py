from sqlalchemy import text
from app.db.database import engine

def add_user_id_column():
    with engine.connect() as conn:
        print("Checking for 'user_id' in 'urls' table...")
        try:
            # Check if column exists
            conn.execute(text("SELECT user_id FROM urls LIMIT 1"))
            print("Column 'user_id' already exists.")
        except Exception:
            print("Column 'user_id' not found. Adding it...")
            # Alter table to add user_id column
            conn.execute(text("ALTER TABLE urls ADD COLUMN user_id INT NULL"))
            # Add foreign key constraint (optional but recommended)
            try:
                conn.execute(text("ALTER TABLE urls ADD CONSTRAINT fk_user_id FOREIGN KEY (user_id) REFERENCES users(id)"))
                print("Foreign key constraint added.")
            except Exception as fk_err:
                print(f"Failed to add foreign key constraint: {fk_err}")
            
            conn.commit()
            print("Done!")

if __name__ == "__main__":
    add_user_id_column()
