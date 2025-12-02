package com.yw.aedes.service.impl;

import com.yw.aedes.entity.Faq;
import com.yw.aedes.repository.FaqRepository;
import com.yw.aedes.service.IFaqService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FaqServiceImpl implements IFaqService {
    private final FaqRepository faqRepository;
    
    @Override
    public Page<Faq> getAllFaqs(Pageable pageable) {
        return faqRepository.findAll(pageable);
    }
    
    @Override
    public Page<Faq> getActiveFaqs(Pageable pageable) {
        return faqRepository.findByStatusOrderBySortOrderAsc("active", pageable);
    }
    
    @Override
    public List<Faq> getAllActiveFaqs() {
        return faqRepository.findByStatusOrderBySortOrderAsc("active");
    }
    
    @Override
    public Page<Faq> searchFaqs(String keyword, Pageable pageable) {
        return faqRepository.findByQuestionContainingIgnoreCaseOrderBySortOrderAsc(keyword, pageable);
    }
    
    @Override
    public Page<Faq> getFaqsByCategory(String category, Pageable pageable) {
        return faqRepository.findByCategoryAndStatusOrderBySortOrderAsc(category, "active", pageable);
    }
    
    @Override
    public Faq getFaqById(Long id) {
        return faqRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("FAQ not found with id: " + id));
    }
    
    @Override
    public Faq createFaq(Faq faq) {
        return faqRepository.save(faq);
    }
    
    @Override
    public Faq updateFaq(Long id, Faq faq) {
        Faq existing = getFaqById(id);
        existing.setQuestion(faq.getQuestion());
        existing.setAnswer(faq.getAnswer());
        existing.setCategory(faq.getCategory());
        existing.setSortOrder(faq.getSortOrder());
        existing.setStatus(faq.getStatus());
        return faqRepository.save(existing);
    }
    
    @Override
    public void deleteFaq(Long id) {
        faqRepository.deleteById(id);
    }
}
