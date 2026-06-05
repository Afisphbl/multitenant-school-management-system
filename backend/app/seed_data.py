from app.core.security import get_password_hash
from app.core.database import SessionLocal
from app.models.school import School
from app.models.user import User, UserRole
from app.models.employee import Teacher

def seed():
    db = SessionLocal()
    # Create a school
    school = School(name="Holeta Secondary", code="HS01", school_type="secondary")
    db.add(school)
    db.commit()
    db.refresh(school)

    # Create director
    director = User(
        email="director@holeta.gov.et",
        hashed_password=get_password_hash("director123"),
        full_name="Abebe Bikila",
        role=UserRole.SCHOOL_DIRECTOR,
        school_id=school.id
    )
    db.add(director)

    # Add some teachers
    t1 = Teacher(full_name="Teacher One", school_id=school.id)
    t2 = Teacher(full_name="Teacher Two", school_id=school.id)
    db.add(t1)
    db.add(t2)

    db.commit()
    db.close()

if __name__ == "__main__":
    seed()
