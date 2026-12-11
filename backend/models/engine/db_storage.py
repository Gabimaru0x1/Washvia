#!/usr/bin/python3
"""This module defines the database storage engine for Washvia using
SQLAlchemy.
"""

from os import getenv
from math import ceil
from sqlalchemy import case, create_engine, func, or_, text
from sqlalchemy.orm import sessionmaker, scoped_session, selectinload
from models.base_model import Base
from models.order import Order
from models.user import User


class DBStorage:
    """Database storage engine for Washvia using SQLAlchemy.

    This class manages the connection to the database, handles sessions, and
    provides methods for interacting with the database.

    Attributes:
        __engine: The SQLAlchemy engine instance.
        __session: The SQLAlchemy session instance.
    """
    __session = None

    def __init__(self):
        """Initialize the DBStorage instance by creating a database engine."""
        user = getenv('WASHVIA_MYSQL_USER')
        password = getenv('WASHVIA_MYSQL_PWD')
        host = getenv('WASHVIA_MYSQL_HOST')
        db_name = getenv('WASHVIA_MYSQL_DB')
        connection_url = f'mysql+mysqldb://{user}:{password}@{host}/{db_name}'
        self.__engine = create_engine(connection_url, pool_pre_ping=True)

    def next_wash_id(self):
        """Reserve the next wash ID in MySQL."""
        with self.__engine.begin() as connection:
            result = connection.execute(
                text("INSERT INTO wash_id_sequence () VALUES ()")
            )
            return str(result.lastrowid)

    def all(self, cls=None):
        """Query all objects of a given class from the database.

        Args:
            cls: The class of objects to query. If None, query all classes.

        Returns:
            A dictionary of objects with keys in the format
            <class name>.<object id>.
        """
        obj_dict = {}
        session = self.__session
        if session is None:
            return obj_dict
        if cls is None:
            for subclass in Base.__subclasses__():
                objs = session.query(subclass).all()
                for obj in objs:
                    key = f"{obj.__class__.__name__}.{obj.id}"
                    obj_dict[key] = obj
        else:
            objs = session.query(cls).all()
            for obj in objs:
                key = f"{obj.__class__.__name__}.{obj.id}"
                obj_dict[key] = obj
        return obj_dict

    def new(self, obj):
        """Add a new object to the current database session.

        Args:
            obj: The object to add to the session.
        """
        if self.__session is not None:
            self.__session.add(obj)

    def save(self):
        """Commit all changes made in the current database session."""
        if self.__session is not None:
            self.__session.commit()

    def delete(self, obj=None):
        """Delete an object from the current database session.

        Args:
            obj: The object to delete. If None, do nothing.
        """
        if obj is not None and self.__session is not None:
            self.__session.delete(obj)

    def reload(self):
        """Reload the database session and create all tables in the
        database."""
        Base.metadata.create_all(self.__engine)
        session_factory = sessionmaker(
            bind=self.__engine, expire_on_commit=False
        )
        self.__session = scoped_session(session_factory)

    def close(self):
        """Close the current database session."""
        if self.__session is not None:
            self.__session.remove()

    def get(self, cls, id):
        """Retrieve an object based on its class and ID.

        Args:
            cls: The class of the object to retrieve.
            id: The ID of the object to retrieve.

        Returns:
            The object if found, otherwise None.
        """
        if cls is None or id is None or self.__session is None:
            return None
        return self.__session.query(cls).get(id)

    def get_by_email(self, cls, email):
        """Retrieve an object based on its class and email.

        Args:
            cls: The class of the object to retrieve.
            email: The email of the object to retrieve.

        Returns:
            The object if found, otherwise None.
        """
        if cls is None or email is None or self.__session is None:
            return None
        return self.__session.query(cls).filter_by(email=email).first()

    def count(self, cls=None):
        """Count the number of objects in the database.

        Args:
            cls: The class of objects to count. If None, count all objects.

        Returns:
            The number of objects in the database.
        """
        session = self.__session
        if session is None:
            return 0
        if cls is None:
            return session.query(Base).count()
        return session.query(cls).count()

    def get_orders_for_user(self, user_id):
        """Return a customer's orders, newest first."""
        session = self.__session
        if session is None:
            return []
        return (
            session.query(Order)
            .options(
                selectinload(Order.payment_events),
                selectinload(Order.user),
            )
            .filter_by(user_id=user_id)
            .order_by(
                Order.__table__.c.created_at.desc(),
                Order.__table__.c.id.desc(),
            )
            .all()
        )

    def get_all_orders(self):
        """Return all customers order"""
        session = self.__session
        if session is None:
            return []
        return (
            session.query(Order)
            .options(
                selectinload(Order.payment_events),
                selectinload(Order.user),
            )
            .order_by(
                Order.__table__.c.created_at.desc(),
                Order.__table__.c.id.desc(),
            )
            .all()
        )

    def get_admin_users_page(self, search, page, per_page):
        """Return one matching admin-user page.

        Include wash counts for its users.
        """
        session = self.__session
        if session is None:
            return [], 0, 1, 1, {}

        query = session.query(User)
        if search:
            pattern = f"%{search}%"
            full_name = (
                func.coalesce(User.first_name, "")
                + " "
                + func.coalesce(User.last_name, "")
            )
            query = query.filter(
                or_(
                    User.first_name.ilike(pattern),
                    User.last_name.ilike(pattern),
                    full_name.ilike(pattern),
                    User.email.ilike(pattern),
                    User.phone_number.ilike(pattern),
                )
            )

        total = query.count()
        pages = max(1, ceil(total / per_page))
        page = min(page, pages)
        offset = (page - 1) * per_page
        users = (
            query.order_by(
                User.first_name.asc(),
                User.last_name.asc(),
                User.__table__.c.id.asc(),
            )
            .offset(offset)
            .limit(per_page)
            .all()
        )

        counts_by_user = {}
        user_ids = [user.id for user in users]
        if user_ids:
            status = func.lower(func.trim(Order.status))
            count_rows = (
                session.query(
                    Order.user_id,
                    func.sum(
                        case((status == "awaiting pickup", 1), else_=0)
                    ),
                    func.sum(
                        case(
                            (
                                status.in_(
                                    ["picked_up", "scheduled", "in progress"]
                                ),
                                1,
                            ),
                            else_=0,
                        )
                    ),
                    func.sum(case((status == "ready", 1), else_=0)),
                    func.count(Order.__table__.c.id),
                )
                .filter(Order.user_id.in_(user_ids))
                .group_by(Order.user_id)
                .all()
            )
            counts_by_user = {
                user_id: {
                    "awaiting": int(awaiting or 0),
                    "in_progress": int(in_progress or 0),
                    "ready": int(ready or 0),
                    "total_orders": int(order_count or 0),
                }
                for user_id, awaiting, in_progress, ready, order_count
                in count_rows
            }

        return users, total, page, pages, counts_by_user

    def get_admin_orders_page(self, page, per_page, status_filter=None):
        """Return one admin order page, total, and unfiltered status counts."""
        session = self.__session
        if session is None:
            return [], 0, 1, {}, 1

        status = func.lower(func.trim(Order.__table__.c.status))
        counts_by_status = dict(
            session.query(status, func.count(Order.__table__.c.id))
            .group_by(status)
            .all()
        )
        query = session.query(Order)
        if status_filter:
            normalized = status_filter.strip().lower()
            accepted_statuses = (
                ["picked_up", "picked up"]
                if normalized == "picked up"
                else [normalized]
            )
            query = query.filter(status.in_(accepted_statuses))

        total = query.count()
        pages = max(1, ceil(total / per_page))
        page = min(page, pages)
        offset = (page - 1) * per_page
        orders = (
            query.options(
                selectinload(Order.payment_events),
                selectinload(Order.user),
            )
            .order_by(
                Order.__table__.c.created_at.desc(),
                Order.__table__.c.id.desc(),
            )
            .offset(offset)
            .limit(per_page)
            .all()
        )
        return orders, total, page, counts_by_status, pages

    def get_orders_for_user_page(self, user_id, page, per_page):
        """Return one user-specific order page with payment details loaded."""
        session = self.__session
        if session is None:
            return [], 0, 1, 1

        query = session.query(Order).filter_by(user_id=user_id)
        total = query.count()
        pages = max(1, ceil(total / per_page))
        page = min(page, pages)
        offset = (page - 1) * per_page
        orders = (
            query.options(
                selectinload(Order.payment_events),
                selectinload(Order.user),
            )
            .order_by(
                Order.__table__.c.created_at.desc(),
                Order.__table__.c.id.desc(),
            )
            .offset(offset)
            .limit(per_page)
            .all()
        )
        return orders, total, page, pages
