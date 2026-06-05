from fastapi import APIRouter
from app.api.v1.endpoints import login, schools, employees, academic, finance, dashboard, users

api_router = APIRouter()
api_router.include_router(login.router, tags=["login"])
api_router.include_router(schools.router, prefix="/schools", tags=["schools"])
api_router.include_router(employees.router, tags=["employees"])
api_router.include_router(academic.router, tags=["academic"])
api_router.include_router(finance.router, tags=["finance"])
api_router.include_router(dashboard.router, tags=["dashboard"])
api_router.include_router(users.router, prefix="/users", tags=["users"])
