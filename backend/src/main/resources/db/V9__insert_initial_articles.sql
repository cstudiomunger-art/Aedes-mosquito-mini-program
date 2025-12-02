-- 插入初始文章数据
INSERT INTO article (title, author, author_avatar, content, image, status, read_count, likes, comments, create_time, update_time)
VALUES 
('除了看动物，国庆来红山还能做什么？', '红山森林动物园', 'https://picsum.photos/100/100?random=10', 
 '<p>国庆假期，红山森林动物园为您准备了丰富多彩的活动！</p><h3>1. 动物科普讲解</h3><p>每天定时定点，饲养员为您讲述动物们的趣事。</p><h3>2. 亲子互动游戏</h3><p>带着孩子一起来参与我们的环保小游戏，赢取精美礼品。</p><h3>3. 摄影大赛</h3><p>拍下您眼中的红山，参与我们的摄影比赛。</p>', 
 'https://picsum.photos/750/500?random=1', 'published', 1024, 128, 45, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),

('致敬珍·古道尔博士：与自然共生', '自然之友', 'https://picsum.photos/100/100?random=11',
 '<p>珍·古道尔博士是世界上最杰出的灵长类动物学家之一。</p><p>她的一生都致力于黑猩猩的研究和保护工作。</p><p>让我们一起学习她的精神，保护我们的地球母亲。</p>',
 'https://picsum.photos/750/500?random=2', 'published', 856, 256, 89, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),

('社区防蚊大作战启动仪式圆满举行', '社区委员会', 'https://picsum.photos/100/100?random=12',
 '<p>为了给居民创造一个舒适的居住环境，我们启动了"防蚊大作战"活动。</p><p>活动现场，志愿者们向居民发放了防蚊物资，并讲解了防蚊知识。</p><p>感谢大家的积极参与！</p>',
 'https://picsum.photos/750/500?random=3', 'published', 2341, 512, 12, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),

('如何正确使用驱蚊液？专家来支招', '健康生活', 'https://picsum.photos/100/100?random=13',
 '<p>夏季蚊虫肆虐，驱蚊液成了家家户户的必备品。</p><p>但是，您真的会用驱蚊液吗？</p><h3>选择合适的成分</h3><p>避蚊胺（DEET）和派卡瑞丁是目前公认最有效的驱蚊成分。</p><h3>正确的使用方法</h3><p>喷洒在皮肤暴露处，避免接触眼睛和伤口。</p>',
 'https://picsum.photos/750/500?random=4', 'draft', 0, 0, 0, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- 为文章添加标签
INSERT INTO article_tags (article_id, tag) VALUES
(1, '热门'),
(1, '活动'),
(2, '人物'),
(2, '环保'),
(3, '新闻'),
(3, '社区'),
(4, '科普'),
(4, '健康');
