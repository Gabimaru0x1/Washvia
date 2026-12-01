CREATE TABLE IF NOT EXISTS order_wash_sequences (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    order_id VARCHAR(60) NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uq_order_wash_sequences_order_id (order_id)
) ENGINE=InnoDB;

INSERT INTO order_wash_sequences (id, order_id)
SELECT MAX(CAST(wash_id AS UNSIGNED)), '__legacy_wash_id_sequence__'
FROM orders
WHERE wash_id REGEXP '^[0-9]+$'
HAVING MAX(CAST(wash_id AS UNSIGNED)) > 0;
