package com.yw.aedes.controller;

import com.yw.aedes.entity.Faq;
import com.yw.aedes.service.IFaqService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/faqs")
@RequiredArgsConstructor
public class FaqController {
    private final IFaqService faqService;
    
    @GetMapping("/active")
    public ResponseEntity<List<Faq>> getAllActiveFaqs() {
        return ResponseEntity.ok(faqService.getAllActiveFaqs());
    }
    
    @GetMapping
    public ResponseEntity<Page<Faq>> getAllFaqs(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String status
    ) {
        PageRequest pageRequest = PageRequest.of(page, size, Sort.by("sortOrder").ascending());
        Page<Faq> faqs;
        
        if (keyword != null && !keyword.isEmpty()) {
            faqs = faqService.searchFaqs(keyword, pageRequest);
        } else if (category != null && !category.isEmpty()) {
            faqs = faqService.getFaqsByCategory(category, pageRequest);
        } else if ("active".equals(status)) {
            faqs = faqService.getActiveFaqs(pageRequest);
        } else {
            faqs = faqService.getAllFaqs(pageRequest);
        }
        
        return ResponseEntity.ok(faqs);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Faq> getFaqById(@PathVariable Long id) {
        return ResponseEntity.ok(faqService.getFaqById(id));
    }
    
    @PostMapping
    public ResponseEntity<Faq> createFaq(@RequestBody Faq faq) {
        return ResponseEntity.ok(faqService.createFaq(faq));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Faq> updateFaq(@PathVariable Long id, @RequestBody Faq faq) {
        return ResponseEntity.ok(faqService.updateFaq(id, faq));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteFaq(@PathVariable Long id) {
        faqService.deleteFaq(id);
        return ResponseEntity.ok().build();
    }
}
