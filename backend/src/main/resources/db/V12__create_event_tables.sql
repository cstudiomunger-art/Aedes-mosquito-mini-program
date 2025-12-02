-- 创建活动表
CREATE TABLE event (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    subtitle VARCHAR(500),
    cover_image VARCHAR(512),
    location VARCHAR(255) NOT NULL,
    start_time TIMESTAMP NOT NULL,
    end_time TIMESTAMP NOT NULL,
    max_participants INTEGER,
    current_participants INTEGER DEFAULT 0,
    status VARCHAR(50) NOT NULL DEFAULT 'recruiting',
    category VARCHAR(50),
    fee VARCHAR(100),
    content TEXT,
    notes TEXT,
    create_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    update_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 创建报名记录表
CREATE TABLE event_registration (
    id BIGSERIAL PRIMARY KEY,
    event_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'registered',
    register_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    cancel_time TIMESTAMP,
    remark VARCHAR(500),
    FOREIGN KEY (event_id) REFERENCES event(id) ON DELETE CASCADE
);

-- 创建索引
CREATE INDEX idx_event_status ON event(status);
CREATE INDEX idx_event_start_time ON event(start_time);
CREATE INDEX idx_registration_event_id ON event_registration(event_id);
CREATE INDEX idx_registration_user_id ON event_registration(user_id);
CREATE INDEX idx_registration_status ON event_registration(status);
