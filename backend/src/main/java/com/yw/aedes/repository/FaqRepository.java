package com.yw.aedes.repository;

import com.yw.aedes.entity.Faq;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FaqRepository extends JpaRepository<Faq, Long> {
    Page<Faq> findByStatusOrderBySortOrderAsc(String status, Pageable pageable);
    
    List<Faq> findByStatusOrderBySortOrderAsc(String status);
    
    Page<Faq> findByQuestionContainingIgnoreCaseOrderBySortOrderAsc(String keyword, Pageable pageable);
    
    Page<Faq> findByCategoryAndStatusOrderBySortOrderAsc(String category, String status, Pageable pageable);
}
