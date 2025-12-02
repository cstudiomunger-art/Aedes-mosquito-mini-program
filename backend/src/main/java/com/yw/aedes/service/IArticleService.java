package com.yw.aedes.service;

import com.yw.aedes.entity.Article;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface IArticleService {
    Page<Article> getArticles(String keyword, String status, String category, Pageable pageable);
    Article getArticle(Long id);
    Article createArticle(Article article);
    Article updateArticle(Long id, Article article);
    void deleteArticle(Long id);
    void publishArticle(Long id);
    void unpublishArticle(Long id);
}
