-- 插入成就测试数据
INSERT INTO achievements (name, icon, description, unlock_condition, points, sort_order, status, created_at, updated_at) VALUES
('初级巡逻员', '👮', '完成首次巡逻上报', '完成1次巡逻上报', 10, 1, 'active', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('清理大师', '🧹', '累计清理10处孳生地', '累计清理10处孳生地', 50, 2, 'active', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('社区卫士', '🛡️', '累计巡逻时长超过50小时', '累计巡逻时长≥50小时', 100, 3, 'active', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('科普达人', '📚', '阅读20篇科普文章', '阅读20篇文章', 30, 4, 'active', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('活动积极分子', '🌟', '参加5次社区活动', '参加5次活动', 40, 5, 'active', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('环保先锋', '🌱', '兑换3次种子', '兑换3次种子', 25, 6, 'active', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- 插入FAQ测试数据
INSERT INTO faqs (question, answer, category, sort_order, status, created_at, updated_at) VALUES
('如何获得积分？', '您可以通过参与社区巡逻、上报孳生地、参加志愿活动等方式获得积分。积分可以在商城兑换种子。', 'general', 1, 'active', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('上报后多久会处理？', '通常情况下，物业或社区工作人员会在24小时内审核并处理您的上报。', 'patrol', 2, 'active', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('如何报名志愿者？', '在志愿者页面点击立即报名，填写相关信息即可成为社区志愿者。', 'volunteer', 3, 'active', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('如何参加社区活动？', '在活动报名页面浏览即将举行的活动，点击立即报名即可参加。', 'event', 4, 'active', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('种子商城的商品如何兑换？', '在商城选择您喜欢的种子，点击立即兑换，系统会自动扣除相应积分并生成兑换订单。', 'shop', 5, 'active', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);
