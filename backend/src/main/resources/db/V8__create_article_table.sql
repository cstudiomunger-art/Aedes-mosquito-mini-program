CREATE TABLE article (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    author_avatar VARCHAR(512),
    content TEXT,
    image VARCHAR(512),
    status VARCHAR(50) NOT NULL DEFAULT 'draft',
    read_count INTEGER DEFAULT 0,
    likes INTEGER DEFAULT 0,
    comments INTEGER DEFAULT 0,
    create_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    update_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE article_tags (
    article_id BIGINT NOT NULL,
    tag VARCHAR(255),
    FOREIGN KEY (article_id) REFERENCES article(id)
);

CREATE INDEX idx_article_status ON article(status);
CREATE INDEX idx_article_title ON article(title);
