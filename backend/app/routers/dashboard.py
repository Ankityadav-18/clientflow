from fastapi import APIRouter, Depends
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.core.dependencies import get_current_user
from app.database.connection import get_db
from app.models.customer import Customer
from app.models.user import User

router = APIRouter(prefix="/api/dashboard", tags=["Dashboard"])


@router.get("/summary")
def dashboard_summary(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    business_id = current_user.business_id
    total = db.query(func.count(Customer.id)).filter(Customer.business_id == business_id).scalar()
    active = (
        db.query(func.count(Customer.id))
        .filter(Customer.business_id == business_id, Customer.status == "active")
        .scalar()
    )
    return {"total_customers": total, "active_customers": active}