#!/usr/bin/python3
"""Initialize the models package and its shared storage instance."""

from models.user import User
from models.order import Order
from models.payment_event import PaymentEvent
from models.engine.db_storage import DBStorage

storage = DBStorage()
storage.reload()
