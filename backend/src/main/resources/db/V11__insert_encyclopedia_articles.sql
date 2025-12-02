-- 插入伊蚊科普文章
INSERT INTO article (title, author, author_avatar, content, image, status, category, read_count, likes, comments, create_time, update_time)
VALUES 
('认识伊蚊：为什么它如此危险？', '疾控中心', 'https://picsum.photos/100/100?random=20',
 '<h3>什么是伊蚊？</h3><p>伊蚊属于蚊科伊蚊属，是登革热、寨卡病毒等疾病的主要传播媒介。</p><h3>伊蚊的特征</h3><p>伊蚊通常较小，身体呈黑色，腿部有白色条纹。它们白天活动，尤其喜欢在清晨和黄昏叮咬人。</p><h3>为什么危险？</h3><p>伊蚊可以传播多种病毒性疾病，包括登革热、寨卡病毒、黄热病等，对公共卫生构成严重威胁。</p>',
 'https://picsum.photos/750/400?random=20', 'published', 'encyclopedia', 3456, 567, 89, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),

('家庭防蚊的10个实用技巧', '健康生活', 'https://picsum.photos/100/100?random=21',
 '<h3>1. 清除积水</h3><p>定期检查并清除家中的积水，如花盆托盘、废弃容器等。</p><h3>2. 安装纱窗</h3><p>在窗户和门上安装纱窗，防止蚊子进入室内。</p><h3>3. 使用蚊帐</h3><p>睡觉时使用蚊帐，特别是婴幼儿的床铺。</p><h3>4. 种植驱蚊植物</h3><p>薰衣草、薄荷、香茅等植物具有天然驱蚊效果。</p><h3>5. 保持环境清洁</h3><p>定期打扫卫生，减少蚊虫孳生环境。</p>',
 'https://picsum.photos/750/400?random=21', 'published', 'encyclopedia', 5678, 890, 123, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),

('登革热的症状与预防', '医学专家', 'https://picsum.photos/100/100?random=22',
 '<h3>登革热是什么？</h3><p>登革热是由登革病毒引起的急性传染病，主要通过伊蚊叮咬传播。</p><h3>主要症状</h3><ul><li>突然高热（39-40℃）</li><li>剧烈头痛</li><li>肌肉和关节疼痛</li><li>皮疹</li><li>出血倾向</li></ul><h3>如何预防？</h3><p>预防登革热的关键是控制蚊虫，避免被蚊子叮咬。外出时穿长袖长裤，使用驱蚊剂。</p>',
 'https://picsum.photos/750/400?random=22', 'published', 'encyclopedia', 2345, 345, 67, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),

('如何正确使用驱蚊液？', '安全科普', 'https://picsum.photos/100/100?random=23',
 '<h3>选择合适的驱蚊液</h3><p>选择含有避蚊胺（DEET）、派卡瑞丁或柠檬桉油的驱蚊液，这些成分经过验证安全有效。</p><h3>使用方法</h3><ol><li>避开眼睛、嘴巴和伤口</li><li>先涂抹防晒霜，再使用驱蚊液</li><li>根据产品说明定时重新涂抹</li><li>回到室内后及时清洗</li></ol><h3>儿童使用注意事项</h3><p>2个月以下的婴儿不宜使用驱蚊液，可以使用蚊帐和穿长袖衣物代替。</p>',
 'https://picsum.photos/750/400?random=23', 'published', 'encyclopedia', 4123, 512, 78, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- 为科普文章添加标签
INSERT INTO article_tags (article_id, tag)
SELECT id, tag FROM (
  SELECT id, '伊蚊介绍' as tag FROM article WHERE title = '认识伊蚊：为什么它如此危险？'
  UNION ALL SELECT id, '科普' FROM article WHERE title = '认识伊蚊：为什么它如此危险？'
  UNION ALL SELECT id, '防治方法' FROM article WHERE title = '家庭防蚊的10个实用技巧'
  UNION ALL SELECT id, '家庭' FROM article WHERE title = '家庭防蚊的10个实用技巧'
  UNION ALL SELECT id, '疾病预防' FROM article WHERE title = '登革热的症状与预防'
  UNION ALL SELECT id, '登革热' FROM article WHERE title = '登革热的症状与预防'
  UNION ALL SELECT id, '驱蚊剂' FROM article WHERE title = '如何正确使用驱蚊液？'
  UNION ALL SELECT id, '安全提示' FROM article WHERE title = '如何正确使用驱蚊液？'
) AS tags;
