package com.CatalogService.CatalogService.Service;

import com.CatalogService.CatalogService.Controller.CatalogDTOs.ProductResponse;
import com.CatalogService.CatalogService.Data.Product;
import com.CatalogService.CatalogService.Data.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class ProductServiceApp {

    private final ProductRepository productRepository;

    public ProductServiceApp(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public List<ProductResponse> getAllProducts(String category, String search) {
        List<Product> products;

        if (category != null && !category.isEmpty() && search != null && !search.isEmpty()) {
            products = productRepository.findByCategoryAndNameContainingIgnoreCase(category, search);
        } else if (category != null && !category.isEmpty()) {
            products = productRepository.findByCategory(category);
        } else if (search != null && !search.isEmpty()) {
            products = productRepository.findByNameContainingIgnoreCase(search);
        } else {
            products = productRepository.findAll();
        }

        List<ProductResponse> responses = new ArrayList<>();
        for (Product product : products) {
            responses.add(mapToProductResponse(product));
        }
        return responses;
    }

    public ProductResponse getProductById(Long id) {
        Optional<Product> productOptional = productRepository.findById(id);
        if (productOptional.isPresent()) {
            return mapToProductResponse(productOptional.get());
        } else {
            throw new RuntimeException("Product not found");
        }
    }

    private ProductResponse mapToProductResponse(Product product) {
        ProductResponse response = new ProductResponse();
        response.setId(product.getId());
        response.setName(product.getName());
        response.setDescription(product.getDescription());
        response.setPrice(product.getPrice());
        response.setImageUrl(product.getImageUrl());
        response.setCategory(product.getCategory());
        return response;
    }
}