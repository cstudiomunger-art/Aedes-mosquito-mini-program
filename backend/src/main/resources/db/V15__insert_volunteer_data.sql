-- 插入示例志愿活动
INSERT INTO volunteer_activity (title, description, location, start_time, end_time, max_participants, current_participants, status, service_hours, cover_image)
VALUES 
('社区清洁日活动', '组织志愿者清理社区环境，美化家园', '红山社区广场', 
 '2024-01-20 09:00:00', '2024-01-20 12:00:00', 
 30, 15, 'recruiting', 3, 'https://picsum.photos/600/400?random=20'),

('防蚊知识宣传', '向居民宣传防蚊知识，发放防蚊物资', '社区各个小区',
 '2024-01-22 14:00:00', '2024-01-22 17:00:00',
 20, 8, 'recruiting', 3, 'https://picsum.photos/600/400?random=21'),

('老人关怀活动', '探访社区独居老人，提供生活帮助', '社区养老服务中心',
 '2024-01-25 10:00:00', '2024-01-25 16:00:00',
 15, 10, 'recruiting', 6, 'https://picsum.photos/600/400?random=22');
