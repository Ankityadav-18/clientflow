from fastapi import APIRouter, Depends
from sqlalchemy import desc, func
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

    total = (
        db.query(func.count(Customer.id))
        .filter(Customer.business_id == business_id)
        .scalar()
    )
    active = (
        db.query(func.count(Customer.id))
        .filter(Customer.business_id == business_id, Customer.status == "active")
        .scalar()
    )

    recent_rows = (
        db.query(Customer)
        .filter(Customer.business_id == business_id)
        .order_by(desc(Customer.id))
        .limit(5)
        .all()
    )

    recent_customers = [
        {
            "id": c.id,
            "name": getattr(c, "name", None)
            or getattr(c, "full_name", None)
            or getattr(c, "company", None)
            or "Unnamed",
            "email": c.email,
            "phone": getattr(c, "phone", None),
            "status": c.status,
            "created_at": c.created_at.isoformat() if getattr(c, "created_at", None) else None,
        }
        for c in recent_rows
    ]
    return {
        "total_customers": total,
        "active_customers": active,
        "recent_customers": recent_customers,
    }