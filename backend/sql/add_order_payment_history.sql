CREATE TABLE payment_events (
    id VARCHAR(60) NOT NULL,
    created_at DATETIME NOT NULL,
    updated_at DATETIME NOT NULL,
    order_id VARCHAR(60) NOT NULL,
    marked_by_admin_id VARCHAR(60) NOT NULL,
    method VARCHAR(32) NOT NULL,
    reference VARCHAR(128) NULL,
    paid_at DATETIME NOT NULL,
    PRIMARY KEY (id),
    INDEX ix_payment_events_order_id (order_id),
    CONSTRAINT fk_payment_events_order
        FOREIGN KEY (order_id) REFERENCES orders(id),
    CONSTRAINT fk_payment_events_admin
        FOREIGN KEY (marked_by_admin_id) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
