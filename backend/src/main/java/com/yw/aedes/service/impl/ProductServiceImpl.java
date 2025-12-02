package com.yw.aedes.service.impl;

import com.yw.aedes.entity.Product;
import com.yw.aedes.entity.ProductOrder;
import com.yw.aedes.repository.ProductOrderRepository;
import com.yw.aedes.repository.ProductRepository;
import com.yw.aedes.service.IProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import javax.persistence.criteria.Predicate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class ProductServiceImpl implements IProductService {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private ProductOrderRepository orderRepository;

    @Override
    public Page<Product> getProducts(String keyword, String category, String status, Pageable pageable) {
        Specification<Product> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();
            
            if (StringUtils.hasText(keyword)) {
                predicates.add(cb.like(root.get("name"), "%" + keyword + "%"));
            }
            
            if (StringUtils.hasText(category)) {
                predicates.add(cb.equal(root.get("category"), category));
            }
            
            if (StringUtils.hasText(status)) {
                predicates.add(cb.equal(root.get("status"), status));
            }
            
            return cb.and(predicates.toArray(new Predicate[0]));
        };
        
        return productRepository.findAll(spec, pageable);
    }

    @Override
    public Product getProduct(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("商品不存在"));
    }

    @Override
    public Product createProduct(Product product) {
        if (product.getStatus() == null) {
            product.setStatus("available");
        }
        if (product.getStock() == null) {
            product.setStock(0);
        }
        return productRepository.save(product);
    }

    @Override
    public Product updateProduct(Long id, Product product) {
        Product existing = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("商品不存在"));
        
        existing.setName(product.getName());
        existing.setDescription(product.getDescription());
        existing.setImage(product.getImage());
        existing.setPointsCost(product.getPointsCost());
        existing.setStock(product.getStock());
        existing.setCategory(product.getCategory());
        
        if (product.getStatus() != null) {
            existing.setStatus(product.getStatus());
        }
        
        return productRepository.save(existing);
    }

    @Override
    public void deleteProduct(Long id) {
        productRepository.deleteById(id);
    }

    @Override
    @Transactional
    public ProductOrder exchangeProduct(Long productId, Long userId) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("商品不存在"));
        
        // 检查库存
        if (product.getStock() <= 0) {
            throw new RuntimeException("商品库存不足");
        }
        
        // TODO: 检查用户积分是否足够
        // TODO: 扣除用户积分
        
        // 创建订单
        ProductOrder order = new ProductOrder();
        order.setUserId(userId);
        order.setProductId(productId);
        order.setProductName(product.getName());
        order.setPointsCost(product.getPointsCost());
        order.setStatus("completed");
        order.setCompleteTime(LocalDateTime.now());
        order = orderRepository.save(order);
        
        // 减少库存
        product.setStock(product.getStock() - 1);
        productRepository.save(product);
        
        return order;
    }

    @Override
    public List<ProductOrder> getUserOrders(Long userId) {
        return orderRepository.findByUserId(userId);
    }

    @Override
    public ProductOrder getOrder(Long orderId) {
        return orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("订单不存在"));
    }
}
