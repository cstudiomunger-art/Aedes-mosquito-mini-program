package com.yw.aedes.controller;

import com.yw.aedes.entity.Product;
import com.yw.aedes.entity.ProductOrder;
import com.yw.aedes.service.IProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/products")
public class ProductController {

    @Autowired
    private IProductService productService;

    @GetMapping
    public ResponseEntity<Page<Product>> getProducts(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String status,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize) {
        
        PageRequest pageRequest = PageRequest.of(page - 1, pageSize, Sort.by("createTime").descending());
        return ResponseEntity.ok(productService.getProducts(keyword, category, status, pageRequest));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Product> getProduct(@PathVariable Long id) {
        return ResponseEntity.ok(productService.getProduct(id));
    }

    @PostMapping
    public ResponseEntity<Product> createProduct(@RequestBody Product product) {
        return ResponseEntity.ok(productService.createProduct(product));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Product> updateProduct(@PathVariable Long id, @RequestBody Product product) {
        return ResponseEntity.ok(productService.updateProduct(id, product));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
        return ResponseEntity.ok().build();
    }

    // 兑换商品
    @PostMapping("/{productId}/exchange")
    public ResponseEntity<ProductOrder> exchangeProduct(
            @PathVariable Long productId,
            @RequestBody Map<String, Long> request) {
        Long userId = request.get("userId");
        return ResponseEntity.ok(productService.exchangeProduct(productId, userId));
    }

    // 我的兑换记录
    @GetMapping("/users/{userId}/orders")
    public ResponseEntity<List<ProductOrder>> getUserOrders(@PathVariable Long userId) {
        return ResponseEntity.ok(productService.getUserOrders(userId));
    }

    // 订单详情
    @GetMapping("/orders/{orderId}")
    public ResponseEntity<ProductOrder> getOrder(@PathVariable Long orderId) {
        return ResponseEntity.ok(productService.getOrder(orderId));
    }
}
