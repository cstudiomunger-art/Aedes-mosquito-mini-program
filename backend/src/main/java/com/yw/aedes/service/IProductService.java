package com.yw.aedes.service;

import com.yw.aedes.entity.Product;
import com.yw.aedes.entity.ProductOrder;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface IProductService {
    // 商品管理
    Page<Product> getProducts(String keyword, String category, String status, Pageable pageable);
    Product getProduct(Long id);
    Product createProduct(Product product);
    Product updateProduct(Long id, Product product);
    void deleteProduct(Long id);
    
    // 兑换管理
    ProductOrder exchangeProduct(Long productId, Long userId);
    List<ProductOrder> getUserOrders(Long userId);
    ProductOrder getOrder(Long orderId);
}
