-- 创建商品表
CREATE TABLE product (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    image VARCHAR(512),
    points_cost INTEGER NOT NULL,
    stock INTEGER DEFAULT 0,
    category VARCHAR(50),
    status VARCHAR(50) NOT NULL DEFAULT 'available',
    create_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    update_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 创建兑换订单表
CREATE TABLE product_order (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    product_name VARCHAR(255),
    points_cost INTEGER,
    status VARCHAR(50) NOT NULL DEFAULT 'pending',
    order_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    complete_time TIMESTAMP,
    remark VARCHAR(500),
    FOREIGN KEY (product_id) REFERENCES product(id) ON DELETE SET NULL
);

-- 创建索引
CREATE INDEX idx_product_category ON product(category);
CREATE INDEX idx_product_status ON product(status);
CREATE INDEX idx_order_user_id ON product_order(user_id);
CREATE INDEX idx_order_product_id ON product_order(product_id);
CREATE INDEX idx_order_status ON product_order(status);
