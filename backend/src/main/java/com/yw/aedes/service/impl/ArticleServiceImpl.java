package com.yw.aedes.service.impl;

import com.yw.aedes.entity.Article;
import com.yw.aedes.repository.ArticleRepository;
import com.yw.aedes.service.IArticleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import javax.persistence.criteria.Predicate;
import java.util.ArrayList;
import java.util.List;

@Service
public class ArticleServiceImpl implements IArticleService {

    @Autowired
    private ArticleRepository articleRepository;

    @Override
    public Page<Article> getArticles(String keyword, String status, String category, Pageable pageable) {
        Specification<Article> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();
            
            if (StringUtils.hasText(keyword)) {
                predicates.add(cb.like(root.get("title"), "%" + keyword + "%"));
            }
            
            if (StringUtils.hasText(status)) {
                predicates.add(cb.equal(root.get("status"), status));
            }
            
            if (StringUtils.hasText(category)) {
                predicates.add(cb.equal(root.get("category"), category));
            }
            
            return cb.and(predicates.toArray(new Predicate[0]));
        };
        
        return articleRepository.findAll(spec, pageable);
    }

    @Override
    public Article getArticle(Long id) {
        Article article = articleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("文章不存在"));
        
        // 增加阅读数
        article.setReadCount(article.getReadCount() + 1);
        return articleRepository.save(article);
    }

    @Override
    public Article createArticle(Article article) {
        if (article.getStatus() == null) {
            article.setStatus("draft");
        }
        return articleRepository.save(article);
    }

    @Override
    public Article updateArticle(Long id, Article article) {
        Article existing = articleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("文章不存在"));
        
        existing.setTitle(article.getTitle());
        existing.setAuthor(article.getAuthor());
        existing.setImage(article.getImage());
        existing.setContent(article.getContent());
        existing.setTags(article.getTags());
        
        if (article.getStatus() != null) {
            existing.setStatus(article.getStatus());
        }
        
        return articleRepository.save(existing);
    }

    @Override
    public void deleteArticle(Long id) {
        articleRepository.deleteById(id);
    }

    @Override
    public void publishArticle(Long id) {
        Article article = articleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("文章不存在"));
        article.setStatus("published");
        articleRepository.save(article);
    }

    @Override
    public void unpublishArticle(Long id) {
        Article article = articleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("文章不存在"));
        article.setStatus("offline");
        articleRepository.save(article);
    }
}
