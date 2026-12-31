from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import or_
from sqlalchemy.orm import Session
from app.core.dependencies import get_current_user, require_role

from app.core.dependencies import get_current_user
from app.database.connection import get_db
from app.models.customer import Customer
from app.models.user import User
from app.schemas.customer import CustomerCreate, CustomerResponse, CustomerUpdate

router = APIRouter(prefix="/api/customers", tags=["Customers"])


def get_user_business_id(user: User) -> int:
    if user.business_id is None:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="User is not linked to a business")
    return user.business_id


def get_customer_for_business(db: Session, customer_id: int, business_id: int) -> Customer:
    customer = (
        db.query(Customer)
        .filter(Customer.id == customer_id, Customer.business_id == business_id)
        .first()
    )
    if customer is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Customer not found")
    return customer


@router.get("", response_model=list[CustomerResponse])
def list_customers(
    search: str | None = Query(default=None, max_length=100),
    skip: int = Query(default=0, ge=0),
    limit: int = Query(default=20, ge=1, le=100),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    business_id = get_user_business_id(current_user)
    query = db.query(Customer).filter(Customer.business_id == business_id)

    if search:
        pattern = f"%{search}%"
        query = query.filter(
            or_(
                Customer.full_name.ilike(pattern),
                Customer.company_name.ilike(pattern),
                Customer.email.ilike(pattern),
            )
        )

    return query.order_by(Customer.id.desc()).offset(skip).limit(limit).all()


@router.post("", response_model=CustomerResponse, status_code=status.HTTP_201_CREATED)
def create_customer(
    data: CustomerCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    business_id = get_user_business_id(current_user)
    customer = Customer(business_id=business_id, **data.model_dump())
    db.add(customer)
    db.commit()
    db.refresh(customer)
    return customer


@router.get("/{customer_id}", response_model=CustomerResponse)
def get_customer(
    customer_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    business_id = get_user_business_id(current_user)
    return get_customer_for_business(db, customer_id, business_id)


@router.put("/{customer_id}", response_model=CustomerResponse)
def update_customer(
    customer_id: int,
    data: CustomerUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    business_id = get_user_business_id(current_user)
    customer = get_customer_for_business(db, customer_id, business_id)

    for field, value in data.model_dump(exclude_unset=True).items():
        setattr(customer, field, value)

    db.commit()
    db.refresh(customer)
    return customer


@router.delete("/{customer_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_customer(
    customer_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("admin")),
):
    business_id = get_user_business_id(current_user)
    customer = get_customer_for_business(db, customer_id, business_id)
    db.delete(customer)
    db.commit()