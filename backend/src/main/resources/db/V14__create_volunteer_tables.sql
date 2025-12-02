-- 创建志愿者表
CREATE TABLE volunteer (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE,
    status VARCHAR(50) NOT NULL DEFAULT 'active',
    register_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    total_hours INTEGER DEFAULT 0,
    activity_count INTEGER DEFAULT 0,
    remark VARCHAR(500)
);

-- 创建志愿活动表
CREATE TABLE volunteer_activity (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    location VARCHAR(255) NOT NULL,
    start_time TIMESTAMP NOT NULL,
    end_time TIMESTAMP NOT NULL,
    max_participants INTEGER,
    current_participants INTEGER DEFAULT 0,
    status VARCHAR(50) NOT NULL DEFAULT 'recruiting',
    service_hours INTEGER,
    cover_image VARCHAR(512),
    create_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    update_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 创建志愿者参与记录表
CREATE TABLE volunteer_participation (
    id BIGSERIAL PRIMARY KEY,
    activity_id BIGINT NOT NULL,
    volunteer_id BIGINT NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'registered',
    join_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    finish_time TIMESTAMP,
    actual_hours INTEGER,
    feedback TEXT,
    FOREIGN KEY (activity_id) REFERENCES volunteer_activity(id) ON DELETE CASCADE,
    FOREIGN KEY (volunteer_id) REFERENCES volunteer(id) ON DELETE CASCADE
);

-- 创建索引
CREATE INDEX idx_volunteer_user_id ON volunteer(user_id);
CREATE INDEX idx_volunteer_status ON volunteer(status);
CREATE INDEX idx_activity_status ON volunteer_activity(status);
CREATE INDEX idx_activity_start_time ON volunteer_activity(start_time);
CREATE INDEX idx_participation_activity_id ON volunteer_participation(activity_id);
CREATE INDEX idx_participation_volunteer_id ON volunteer_participation(volunteer_id);
CREATE INDEX idx_participation_status ON volunteer_participation(status);
