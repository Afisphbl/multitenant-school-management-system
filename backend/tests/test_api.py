import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from app.main import app
from app.core.database import Base, get_db
from app.core.security import get_password_hash
from app.models.user import User, UserRole
from app.models.school import School

SQLALCHEMY_DATABASE_URL = "sqlite:///./test.db"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def override_get_db():
    try:
        db = TestingSessionLocal()
        yield db
    finally:
        db.close()

app.dependency_overrides[get_db] = override_get_db

client = TestClient(app)

@pytest.fixture(autouse=True)
def setup_db():
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    db = TestingSessionLocal()
    # Add ministry admin
    admin = User(
        email="admin@test.com",
        hashed_password=get_password_hash("password"),
        role=UserRole.MINISTRY_ADMIN,
        is_active=True
    )
    db.add(admin)
    db.commit()
    db.close()
    yield

def get_admin_token():
    response = client.post(
        "/api/v1/login/access-token",
        data={"username": "admin@test.com", "password": "password"}
    )
    return response.json()["access_token"]

def test_create_school():
    token = get_admin_token()
    response = client.post(
        "/api/v1/schools/",
        json={"name": "Test School", "code": "TS001"},
        headers={"Authorization": f"Bearer {token}"}
    )
    assert response.status_code == 200
    assert response.json()["name"] == "Test School"

def test_tenant_isolation():
    token = get_admin_token()
    # 1. Create school
    res = client.post("/api/v1/schools/", json={"name": "S1", "code": "S1"}, headers={"Authorization": f"Bearer {token}"})
    s1_id = res.json()["id"]

    # 2. Create director for S1
    client.post(f"/api/v1/schools/{s1_id}/director", json={"email": "d1@test.com", "password": "pass", "full_name": "D1", "role": "school_director"}, headers={"Authorization": f"Bearer {token}"})

    # 3. Login as D1
    res = client.post("/api/v1/login/access-token", data={"username": "d1@test.com", "password": "pass"})
    d1_token = res.json()["access_token"]

    # 4. Create teacher in S1
    client.post("/api/v1/teachers", json={"full_name": "Teacher 1"}, headers={"Authorization": f"Bearer {d1_token}"})

    # 5. Create another school S2
    res = client.post("/api/v1/schools/", json={"name": "S2", "code": "S2"}, headers={"Authorization": f"Bearer {token}"})
    s2_id = res.json()["id"]
    client.post(f"/api/v1/schools/{s2_id}/director", json={"email": "d2@test.com", "password": "pass", "full_name": "D2", "role": "school_director"}, headers={"Authorization": f"Bearer {token}"})

    # 6. Login as D2
    res = client.post("/api/v1/login/access-token", data={"username": "d2@test.com", "password": "pass"})
    d2_token = res.json()["access_token"]

    # 7. D2 should NOT see Teacher 1
    res = client.get("/api/v1/teachers", headers={"Authorization": f"Bearer {d2_token}"})
    assert len(res.json()) == 0

    # 8. D1 should see Teacher 1
    res = client.get("/api/v1/teachers", headers={"Authorization": f"Bearer {d1_token}"})
    assert len(res.json()) == 1
