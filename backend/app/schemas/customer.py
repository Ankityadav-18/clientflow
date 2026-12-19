from datetime import datetime

from pydantic import BaseModel, EmailStr, Field


class CustomerCreate(BaseModel):
    full_name: str = Field(min_length=2, max_length=100)
    company_name: str | None = Field(default=None, max_length=150)
    email: EmailStr | None = None
    phone: str | None = Field(default=None, max_length=30)
    address: str | None = Field(default=None, max_length=255)
    industry: str | None = Field(default=None, max_length=100)
    status: str = Field(default="active", max_length=20)
    notes: str | None = Field(default=None, max_length=1000)


class CustomerUpdate(BaseModel):
    full_name: str | None = Field(default=None, min_length=2, max_length=100)
    company_name: str | None = Field(default=None, max_length=150)
    email: EmailStr | None = None
    phone: str | None = Field(default=None, max_length=30)
    address: str | None = Field(default=None, max_length=255)
    industry: str | None = Field(default=None, max_length=100)
    status: str | None = Field(default=None, max_length=20)
    notes: str | None = Field(default=None, max_length=1000)


class CustomerResponse(BaseModel):
    id: int
    business_id: int
    full_name: str
    company_name: str | None
    email: str | None
    phone: str | None
    address: str | None
    industry: str | None
    status: str
    notes: str | None
    created_at: datetime

    model_config = {"from_attributes": True}