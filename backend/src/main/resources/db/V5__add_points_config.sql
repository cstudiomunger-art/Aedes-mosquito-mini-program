-- 添加积分配置表
-- 版本: V5

-- 表: points_config - 积分配置表
CREATE TABLE IF NOT EXISTS points_config (
    id BIGSERIAL PRIMARY KEY,
    config_key VARCHAR(100) NOT NULL UNIQUE,
    config_value INTEGER NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 索引
CREATE INDEX IF NOT EXISTS idx_pc_key ON points_config(config_key);

-- 初始化默认积分配置
INSERT INTO points_config (config_key, config_value, description) VALUES
    ('report_points_reward', 20, '上报孳生地奖励积分'),
    ('cleaning_points_reward', 50, '完成清理奖励积分'),
    ('sop_task_points_reward', 5, 'SOP任务完成奖励积分')
ON CONFLICT (config_key) DO NOTHING;

