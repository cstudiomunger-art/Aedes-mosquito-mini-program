-- 添加地址字段到社区巡逻点表
-- 版本: V3

-- 添加 address 字段到 community_patrol_points 表
ALTER TABLE community_patrol_points 
ADD COLUMN IF NOT EXISTS address TEXT;

-- 创建工具投放点表
CREATE TABLE IF NOT EXISTS tool_distribution_points (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address TEXT NOT NULL,
    latitude DECIMAL(10, 7) NOT NULL,
    longitude DECIMAL(10, 7) NOT NULL,
    description TEXT,
    contact_phone VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 索引
CREATE INDEX IF NOT EXISTS idx_tdp_location ON tool_distribution_points(latitude, longitude);

