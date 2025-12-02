-- 添加 category 字段到 article 表
ALTER TABLE article ADD COLUMN category VARCHAR(50) DEFAULT 'news';

-- 为 category 添加索引以提升查询性能
CREATE INDEX idx_article_category ON article(category);
