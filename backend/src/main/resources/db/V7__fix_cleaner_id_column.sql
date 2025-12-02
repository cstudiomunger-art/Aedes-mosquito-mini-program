-- 版本: V7
-- 修复 cleaner_id 列缺失问题

-- 确保 cleaner_id 列存在（如果不存在则创建）
ALTER TABLE community_patrol_points 
ADD COLUMN IF NOT EXISTS cleaner_id BIGINT REFERENCES users(id);

-- 如果索引不存在，创建索引
CREATE INDEX IF NOT EXISTS idx_cpp_cleaner_id ON community_patrol_points(cleaner_id);

