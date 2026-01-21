package com.hill.products_api.service;

import com.hill.products_api.mapper.ProductMapper;
import com.hill.products_api.model.dto.ProductDTO;
import com.hill.products_api.model.entity.Product;
import com.hill.products_api.repository.ProductRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
public class ProductServiceImpl implements ProductService{

    private ProductRepository productRepository;

    @Override
    public ProductDTO createProduct(ProductDTO productDTO) {
        Product product = ProductMapper.mapToProductEntity(productDTO);
        Product savedProduct = productRepository.save(product);
        return ProductMapper.mapToProductDTO(savedProduct);
    }

    @Override
    public List<ProductDTO> getAllProducts() {
        List<Product> productList = productRepository.findAll();
        return productList.stream().map(ProductMapper::mapToProductDTO).toList();
    }
}
