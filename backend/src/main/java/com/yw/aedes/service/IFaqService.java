package com.yw.aedes.service;

import com.yw.aedes.entity.Faq;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface IFaqService {
    Page<Faq> getAllFaqs(Pageable pageable);
    
    Page<Faq> getActiveFaqs(Pageable pageable);
    
    List<Faq> getAllActiveFaqs();
    
    Page<Faq> searchFaqs(String keyword, Pageable pageable);
    
    Page<Faq> getFaqsByCategory(String category, Pageable pageable);
    
    Faq getFaqById(Long id);
    
    Faq createFaq(Faq faq);
    
    Faq updateFaq(Long id, Faq faq);
    
    void deleteFaq(Long id);
}
