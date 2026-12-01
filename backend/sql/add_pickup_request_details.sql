ALTER TABLE orders
    ADD COLUMN services JSON NULL,
    ADD COLUMN phone_number VARCHAR(20) NULL,
    ADD COLUMN extra_message TEXT NULL;
