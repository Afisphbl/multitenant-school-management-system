from app.core.database import SessionLocal
from app.models.user import User, UserRole
from app.core.security import get_password_hash

def init_db():
    db = SessionLocal()
    user = db.query(User).filter(User.email == "admin@holeta.gov.et").first()
    if not user:
        user = User(
            email="admin@holeta.gov.et",
            hashed_password=get_password_hash("admin123"),
            full_name="Ministry Admin",
            role=UserRole.MINISTRY_ADMIN,
            is_active=True,
        )
        db.add(user)
        db.commit()
    db.close()

if __name__ == "__main__":
    init_db()
