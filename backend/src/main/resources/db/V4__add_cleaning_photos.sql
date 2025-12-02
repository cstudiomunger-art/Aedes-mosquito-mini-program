-- 添加清理后照片和工具归还照片字段
-- 版本: V4

-- 添加清理后照片URL字段
ALTER TABLE community_patrol_points 
ADD COLUMN IF NOT EXISTS cleaned_photo_url TEXT;

-- 添加工具归还照片URL字段
ALTER TABLE community_patrol_points 
ADD COLUMN IF NOT EXISTS tool_return_photo_url TEXT;

-- 修改状态枚举，移除PROCESSING状态（因为用户自己清理，不需要中间状态）
-- 状态：PENDING（已上报待清理）-> COMPLETED（已完成清理和工具归还）

-- 移除cleaner_id字段（因为都是用户自己清理）
-- 注意：如果已有数据，需要先处理数据
-- ALTER TABLE community_patrol_points DROP COLUMN IF EXISTS cleaner_id;

