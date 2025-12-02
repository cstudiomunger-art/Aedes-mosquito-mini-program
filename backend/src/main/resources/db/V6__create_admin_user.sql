-- 版本: V6
-- 创建默认管理员用户

-- 插入默认管理员用户（如果不存在）
-- 用户名: admin
-- 密码: admin123 (在代码中硬编码验证)
-- 注意: openid 必须唯一，使用 'admin_' + 时间戳确保唯一性
INSERT INTO users (openid, nickname, avatar_url, role, points, level, created_at)
SELECT 
    'admin_' || EXTRACT(EPOCH FROM CURRENT_TIMESTAMP)::BIGINT,
    'admin',
    'https://via.placeholder.com/100',
    'ADMIN',
    0,
    1,
    CURRENT_TIMESTAMP
WHERE NOT EXISTS (
    SELECT 1 FROM users WHERE nickname = 'admin' AND role = 'ADMIN'
);

