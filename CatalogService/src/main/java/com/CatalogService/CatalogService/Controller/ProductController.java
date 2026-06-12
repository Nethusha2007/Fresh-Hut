package com.CatalogService.CatalogService.Controller;

import com.CatalogService.CatalogService.Controller.CatalogDTOs.ProductResponse;
import com.CatalogService.CatalogService.Service.ProductServiceApp;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/products")
// --- FIX IS HERE: Changed 'origins' to 'originPatterns' ---
@CrossOrigin(originPatterns = "*", allowCredentials = "true")
public class ProductController {

    private final ProductServiceApp productService;

    public ProductController(ProductServiceApp productService) {
        this.productService = productService;
    }

    @GetMapping
    public ResponseEntity<List<ProductResponse>> getAllProducts(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String search) {

        List<ProductResponse> products = productService.getAllProducts(category, search);
        return new ResponseEntity<>(products, HttpStatus.OK);
    }

    @GetMapping("/{productId}")
    public ResponseEntity<ProductResponse> getProductById(@PathVariable Long productId) {
        try {
            ProductResponse product = productService.getProductById(productId);
            return new ResponseEntity<>(product, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }
}