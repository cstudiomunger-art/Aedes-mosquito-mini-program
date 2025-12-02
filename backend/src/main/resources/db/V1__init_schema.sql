-- 伊蚊清剿队数据库初始化DDL
-- 版本: V1

-- 表1: users - 用户表
CREATE TABLE IF NOT EXISTS users (
    id BIGSERIAL PRIMARY KEY,
    openid VARCHAR(128) NOT NULL UNIQUE,
    nickname VARCHAR(255) NOT NULL,
    avatar_url TEXT NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('USER', 'CLEANER', 'ADMIN')),
    points INTEGER NOT NULL DEFAULT 0,
    level INTEGER NOT NULL DEFAULT 1,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 索引
CREATE INDEX IF NOT EXISTS idx_users_openid ON users(openid);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);

-- 表2: community_patrol_points - 社区巡逻（孳生地）上报点
CREATE TABLE IF NOT EXISTS community_patrol_points (
    id BIGSERIAL PRIMARY KEY,
    reporter_id BIGINT NOT NULL REFERENCES users(id),
    latitude DECIMAL(10, 7) NOT NULL,
    longitude DECIMAL(10, 7) NOT NULL,
    description TEXT,
    photo_url TEXT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'PROCESSING', 'COMPLETED')),
    cleaner_id BIGINT REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    cleaned_at TIMESTAMP WITH TIME ZONE
);

-- 索引
CREATE INDEX IF NOT EXISTS idx_cpp_reporter_id ON community_patrol_points(reporter_id);
CREATE INDEX IF NOT EXISTS idx_cpp_status ON community_patrol_points(status);
CREATE INDEX IF NOT EXISTS idx_cpp_cleaner_id ON community_patrol_points(cleaner_id);

-- 表3: sop_tasks - 标准化操作流程任务定义
CREATE TABLE IF NOT EXISTS sop_tasks (
    id INTEGER PRIMARY KEY,
    area VARCHAR(50) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    points_reward INTEGER NOT NULL DEFAULT 5
);

-- 表4: sop_task_logs - SOP 任务执行日志
CREATE TABLE IF NOT EXISTS sop_task_logs (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id),
    sop_task_id INTEGER NOT NULL REFERENCES sop_tasks(id),
    action VARCHAR(50) NOT NULL,
    ar_photo_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 索引
CREATE INDEX IF NOT EXISTS idx_stl_user_id ON sop_task_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_stl_sop_task_id ON sop_task_logs(sop_task_id);
CREATE INDEX IF NOT EXISTS idx_stl_created_at ON sop_task_logs(created_at);

-- 表5: achievements - 成就定义表
CREATE TABLE IF NOT EXISTS achievements (
    id INTEGER PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT NOT NULL,
    icon_url TEXT NOT NULL,
    unlock_condition JSONB NOT NULL
);

-- 表6: user_achievements - 用户已解锁成就关联表
CREATE TABLE IF NOT EXISTS user_achievements (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id),
    achievement_id INTEGER NOT NULL REFERENCES achievements(id),
    unlocked_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (user_id, achievement_id)
);

-- 联合唯一索引
CREATE INDEX IF NOT EXISTS idx_ua_user_achieve ON user_achievements(user_id, achievement_id);

