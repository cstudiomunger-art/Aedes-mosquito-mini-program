-- 伊蚊清剿队数据库初始数据填充DML
-- 版本: V2

-- 插入SOP任务初始数据
INSERT INTO sop_tasks (id, area, title, description, points_reward) VALUES
(1, '厨房', '清理花盆托盘积水', '检查并清理厨房内所有花盆托盘的积水，防止蚊虫孳生', 5),
(2, '厨房', '清理水槽积水', '清理厨房水槽中的积水，保持干燥', 5),
(3, '阳台', '清理阳台积水', '检查阳台是否有积水，及时清理', 5),
(4, '阳台', '清理花盆托盘积水', '检查并清理阳台上所有花盆托盘的积水', 5),
(5, '卫生间', '清理地漏积水', '检查卫生间地漏，清理积水', 5),
(6, '卫生间', '清理洗手池积水', '清理洗手池中的积水', 5),
(7, '客厅', '清理花瓶积水', '检查并更换客厅花瓶中的水', 5),
(8, '其他', '清理其他积水', '检查并清理其他区域的积水', 5)
ON CONFLICT (id) DO NOTHING;

-- 插入成就初始数据
INSERT INTO achievements (id, name, description, icon_url, unlock_condition) VALUES
(1, '初出茅庐', '完成第一次上报', '/static/achievements/novice.png', '{"type": "report_count", "value": 1}'),
(2, '巡逻新手', '完成10次上报', '/static/achievements/patrol_novice.png', '{"type": "report_count", "value": 10}'),
(3, '巡逻达人', '完成50次上报', '/static/achievements/patrol_expert.png', '{"type": "report_count", "value": 50}'),
(4, '家庭卫士', '完成100次SOP任务', '/static/achievements/household_guardian.png', '{"type": "sop_task_count", "value": 100}'),
(5, '积分达人', '累计获得1000积分', '/static/achievements/points_master.png', '{"type": "points", "value": 1000}'),
(6, '社区英雄', '完成200次上报', '/static/achievements/community_hero.png', '{"type": "report_count", "value": 200}')
ON CONFLICT (id) DO NOTHING;

