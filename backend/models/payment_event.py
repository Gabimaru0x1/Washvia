#!/usr/bin/python3
"""Defines an audited payment record for an order."""

from models.base_model import BaseModel, Base
from sqlalchemy import Column, DateTime, ForeignKey, String
from sqlalchemy.orm import relationship


class PaymentEvent(BaseModel, Base):
    """Records when and how an administrator marks an order as paid."""

    __tablename__ = "payment_events"

    order_id = Column(String(60), ForeignKey("orders.id"), nullable=False)
    marked_by_admin_id = Column(
        String(60), ForeignKey("users.id"), nullable=False
    )
    method = Column(String(32), nullable=False)
    reference = Column(String(128), nullable=True)
    paid_at = Column(DateTime(timezone=True), nullable=False)

    order = relationship("Order", back_populates="payment_events")
    marked_by_admin = relationship("User", foreign_keys=[marked_by_admin_id])
