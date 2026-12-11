#!/usr/bin/python3
"""Defines the ServiceReq class."""

from models.base_model import BaseModel, Base
from sqlalchemy import (
    Boolean,
    Column,
    Date,
    DateTime,
    ForeignKey,
    JSON,
    Numeric,
    String,
    Text,
)
from sqlalchemy.orm import relationship


class Order(BaseModel, Base):
    """Represents a user service request

     Attributes:
            user_id (str): User's id who requested the service.
            service (str): Type of service requested.
            pickup_address (str): User's address for pick up & delivery.
            status (str): Status of the requested service.
            picked_up_on (dt): Picked up date and time.
    """

    __tablename__ = 'orders'

    user_id = Column(String(60), ForeignKey("users.id"), nullable=False)
    wash_id = Column(
        String(60), unique=True, autoincrement=True, nullable=False
    )
    services = Column(JSON, nullable=True)
    phone_number = Column(String(20), nullable=True)
    pickup_address = Column(String(128), nullable=False)
    extra_message = Column(Text, nullable=True)
    total_amount = Column(Numeric(12, 2), nullable=True)
    is_paid = Column(
        Boolean, nullable=False, default=False, server_default="0"
    )
    estimated_ready_on = Column(Date, nullable=True)
    requested_ready_on = Column(Date, nullable=True)
    status = Column(String(20), default="scheduled", nullable=False)
    picked_up_on = Column(DateTime, nullable=True)
    delivered_on = Column(DateTime, nullable=True)
    user = relationship("User", back_populates="orders")
    payment_events = relationship(
        "PaymentEvent",
        back_populates="order",
        order_by="PaymentEvent.paid_at",
    )

    def __init__(self, *args, **kwargs):
        """Initialize a User or restore its attributes from keyword
        arguments.
        """
        super().__init__(*args, **kwargs)
